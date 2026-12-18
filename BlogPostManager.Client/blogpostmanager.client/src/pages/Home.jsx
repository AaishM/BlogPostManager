
import { useEffect, useState, useRef } from 'react'
import api from '../services/api'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Home() {
    const location = useLocation()
    const navigate = useNavigate()
    const notificationShown = useRef(false)
    const successMessage = location.state?.successMessage

    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')
    const [bookmarks, setBookmarks] = useState(() => {
        return JSON.parse(localStorage.getItem('bookmarks')) || []
    })
    const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false)
    const [fetchFailed, setFetchFailed] = useState(false)

    useEffect(() => {
        if (successMessage && !notificationShown.current) {
            notificationShown.current = true
            toast.success(successMessage)

            navigate(location.pathname, {
                replace: true,
                state: null
            })
        }
    }, [successMessage, navigate, location.pathname])

    const toggleBookmark = (postId) => {
        const updatedBookmarks = bookmarks.includes(postId)
            ? bookmarks.filter(id => id !== postId)
            : [...bookmarks, postId]

        setBookmarks(updatedBookmarks)
        localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks))
    }

    const isBookmarked = (postId) => {
        return bookmarks.includes(postId)
    }

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get('/posts')
                setPosts(response.data)
            } catch {
                setFetchFailed(true)
                toast.error('Unable to load blog posts. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])

    const categories = [
        ...new Set(
            posts
                .map(post => post.category?.trim())
                .filter(category => category)
        )
    ].sort((a, b) => a.localeCompare(b))

    const filteredPosts = posts.filter((post) => {
        const matchesSearch =
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.content.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesCategory =
            selectedCategory === '' || post.category === selectedCategory

        const matchesBookmark =
            !showBookmarkedOnly || bookmarks.includes(post.id)

        return matchesSearch && matchesCategory && matchesBookmark
    })

    const getPostImage = (category) => {
        const images = {
            technology: 'photo-1518770660439-4636190af475',
            travel: 'photo-1488646953014-85cb44e25828',
            food: 'photo-1490645935967-10de6ba17061',
            lifestyle: 'photo-1494438639946-1ebd1d20bf85',
            business: 'photo-1460925895917-afdab827c52f',
            default: 'photo-1455390582262-044cdead277a'
        }

        const imageId = images[(category || '').toLowerCase()] || images.default

        return `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=700&q=80`
    }

    const formatDate = (date) => {
        if (!date) return ''

        return new Date(date).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        })
    }

    const calculateReadingTime = (content) => {
        const wordsPerMinute = 200
        const wordCount = (content || '').trim().split(/\s+/).filter(Boolean).length

        return Math.max(1, Math.ceil(wordCount / wordsPerMinute))
    }

    return (
        <div className="home-page">

            <section className="home-header">
                <div>
                    <span className="section-label">THE STORYLINE</span>
                    <h1>Discover Stories & Ideas</h1>
                    <p>Explore articles, share your thoughts and manage your content.</p>
                </div>

                <Link to="/create" className="create-button">
                    + Create New Post
                </Link>
            </section>

            <section className="posts-toolbar">
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Search articles by title or content..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-container">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>

                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>
                <button
                    type="button"
                    className={`saved-filter-button ${showBookmarkedOnly ? 'active' : ''}`}
                    onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
                >
                    <i className={`fa ${showBookmarkedOnly ? 'fa-bookmark' : 'fa-bookmark-o'}`}></i>
                    {showBookmarkedOnly ? 'Show All Articles' : 'Saved Articles'}
                </button>
            </section>

            <section className="posts-section">
                <div className="posts-heading">
                    <h2>Recent Articles</h2>

                    {!loading && !fetchFailed && (
                        <span>{filteredPosts.length} articles</span>
                    )}
                </div>

                {loading && (
                    <p className="loading-message">Loading posts...</p>
                )}

                {!loading && !fetchFailed && posts.length === 0 && (
                    <div className="empty-state">
                        <h3>No articles yet</h3>
                        <p>Start sharing your ideas by creating your first blog post.</p>

                        <Link to="/create" className="create-button">
                            Create Your First Post
                        </Link>
                    </div>
                )}

                {!loading && !fetchFailed && posts.length > 0 && filteredPosts.length === 0 && (
                    <div className="empty-state">
                        <h3>No matching articles</h3>
                        <p>Try changing your search or category filter.</p>
                    </div>
                )}

                {!loading && !fetchFailed && filteredPosts.length > 0 && (
                    <div className="posts-grid">
                        {filteredPosts.map(post => (
                            <article className="post-card" key={post.id}>

                                <img
                                    src={getPostImage(post.category)}
                                    alt={post.category || 'Blog article'}
                                    className="post-image"
                                    onError={(e) => {
                                        e.currentTarget.src =
                                            'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80'
                                    }}
                                />

                                <div className="post-card-content">

                                    <div className="post-card-meta">
                                        <span className="post-category">
                                            {post.category || 'Uncategorised'}
                                        </span>

                                        <button
                                            type="button"
                                            className={`bookmark-button ${isBookmarked(post.id) ? 'bookmarked' : ''}`}
                                            onClick={() => toggleBookmark(post.id)}
                                            title={isBookmarked(post.id) ? 'Remove bookmark' : 'Save bookmark'}
                                            aria-label={isBookmarked(post.id) ? 'Remove bookmark' : 'Save bookmark'}
                                        >
                                            <i className={`fa-solid fa-bookmark ${isBookmarked(post.id) ? 'saved' : ''}`}></i>
                                        </button>
                                    </div>

                                    <h3>{post.title}</h3>

                                    <p className="post-excerpt">
                                        {(post.content || '').length > 150
                                            ? `${post.content.substring(0, 150)}...`
                                            : post.content}
                                    </p>

                                    <div className="post-card-footer">
                                        <div className="post-card-info">
                                            <span>By {post.author}</span>
                                            <span>
                                                {formatDate(post.createdAt)} · {calculateReadingTime(post.content)} min read
                                            </span>
                                        </div>

                                        <Link to={`/posts/${post.id}`}>
                                            Read More <span aria-hidden="true">&rarr;</span>
                                        </Link>
                                    </div>

                                </div>

                            </article>
                        ))}
                    </div>
                )}
            </section>

        </div>
    )
}

export default Home
