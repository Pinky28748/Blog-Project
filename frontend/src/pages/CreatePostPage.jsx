import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import BlogForm from '../components/BlogForm'
import { createPost } from '../services/api'

export default function CreatePostPage() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (values) => {
    setError('')
    setSaving(true)
    try {
      await createPost(values)
      toast.success('Blog post created successfully')
      navigate('/')
    } catch (err) {
      setError(err.message || 'Unable to create post')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h2>Create New Post</h2>
          <p>Fill in the fields to add a new blog post to the backend.</p>
        </div>
      </div>
      {error && <div className="alert error">{error}</div>}
      <BlogForm submitLabel={saving ? 'Saving...' : 'Create Post'} onSubmit={handleSubmit} />
    </section>
  )
}
