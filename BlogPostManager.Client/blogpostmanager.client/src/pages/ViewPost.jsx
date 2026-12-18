
import { useEffect, useState, useRef } from 'react'
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../services/api'

function ViewPost() {
    const location = useLocation()
    const successMessage = location.state?.successMessage
    const { id } = useParams()
    const navigate = useNavigate()
    const notificationShown = useRef(false)
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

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

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await api.get(`/posts/${id}`)
                setPost(response.data)
            } catch {
                setError(true)
                toast.error('Unable to find this blog post.')
            } finally {
                setLoading(false)
            }
        }

        fetchPost()
    }, [id])

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href)
            toast.success('Article link copied successfully!')
        } catch {
            toast.error('Unable to copy the article link.')
        }
    }

    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this blog post?'
        )

        if (!confirmDelete) {
            return
        }

        try {
            await api.delete(`/posts/${id}`)

            navigate('/', {
                state: {
                    successMessage: 'Blog post deleted successfully!'
                }
            })
        } catch {
            toast.error('Unable to delete the post. Please try again.')
        }
    }

    if (loading) {
        return <p className="loading-message">Loading post...</p>
    }

    if (error) {
        return (
            <div className="view-page">
                <Link to="/">Back to Home</Link>
            </div>
        )
    }

    if (!post) {
        return null
    }

    return (
        <div className="view-page">

            <div className="view-top">
                <Link to="/" className="back-link">
                    Back to Home
                </Link>

                <div className="view-actions">
                    <button onClick={handleShare} className="share-button">
                        Share Article
                    </button>

                    <Link to={`/posts/${id}/edit`} className="edit-button">
                        Edit Post
                    </Link>

                    <button onClick={handleDelete} className="delete-button">
                        Delete Post
                    </button>
                </div>

            </div>

            <article className="post-details">

                <span className="post-category">
                    {post.category || 'Uncategorised'}
                </span>

                <h1>{post.title}</h1>

                <div className="post-meta">
                    <span>By {post.author}</span>

                    <span>
                        Published: {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                </div>

                <hr />

                <div className="post-content">
                    {post.content}
                </div>

            </article>
        </div>
    )
}

export default ViewPost
