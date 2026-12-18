
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../services/api'

function CreatePost() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        author: '',
        category: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!formData.title.trim()) {
            toast.error('Please enter a post title.')
            return
        }

        if (!formData.content.trim()) {
            toast.error('Please enter the post content.')
            return
        }

        if (!formData.author.trim()) {
            toast.error('Please enter the author name.')
            return
        }

        if (formData.title.trim().length > 200) {
            toast.error('Title cannot exceed 200 characters.')
            return
        }

        if (formData.author.trim().length > 100) {
            toast.error('Author cannot exceed 100 characters.')
            return
        }

        if (formData.category.trim().length > 100) {
            toast.error('Category cannot exceed 100 characters.')
            return
        }

        try {
            await api.post('/posts', {
                ...formData,
                title: formData.title.trim(),
                content: formData.content.trim(),
                author: formData.author.trim(),
                category: formData.category.trim()
            })

            navigate('/', {
                state: {
                    successMessage: 'Blog post created successfully!'
                }
            })
        } catch {
            toast.error('Unable to create the post. Please check your information and try again.')
        }
    }

    return (
        <div className="create-page">

            <div className="create-header">
                <span className="section-label">The Storyline</span>
                <h1>Create a New Post</h1>
                <p>Share your ideas and create something worth reading.</p>
            </div>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Post Title *</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter your post title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        maxLength="200"
                    />
                    <span className="character-count">
                        {formData.title.length}/200 characters
                    </span>
                </div>

                <div>
                    <label>Content *</label>
                    <textarea
                        name="content"
                        placeholder="Write your blog post here..."
                        value={formData.content}
                        onChange={handleChange}
                        required
                        rows="8"
                    />
                </div>

                <div>
                    <label>Author *</label>
                    <input
                        type="text"
                        name="author"
                        placeholder="Enter the author's name"
                        value={formData.author}
                        onChange={handleChange}
                        required
                        maxLength="100"
                    />
                </div>

                <div>
                    <label>Category</label>
                    <input
                        type="text"
                        name="category"
                        placeholder="e.g. Technology, Travel, Lifestyle"
                        value={formData.category}
                        onChange={handleChange}
                        maxLength="100"
                    />
                </div>

                <div className="form-actions">
                    <Link to="/" className="cancel-button">
                        Cancel
                    </Link>

                    <button type="submit">
                        Create Post
                    </button>
                </div>
                
            </form>
        </div>
    )
}

export default CreatePost
