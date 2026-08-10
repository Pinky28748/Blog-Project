import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import BlogForm from '../components/BlogForm'
import { fetchPostById, updatePost } from '../services/api'

export default function EditPostPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function loadPost() {
      setError('')
      try {
        const data = await fetchPostById(id)
        setPost(data.post)
      } catch (err) {
        setError(err.message || 'Unable to load post')
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [id])

  const handleSubmit = async (values) => {
    setError('')
    setSaving(true)
    try {
      await updatePost(id, values)
      toast.success('Blog post updated successfully')
      navigate('/')
    } catch (err) {
      setError(err.message || 'Unable to update post')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <section className="page-container">
        <div className="loader">Loading post…</div>
      </section>
    )
  }

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h2>Edit Post</h2>
          <p>Update the blog details and save your changes.</p>
        </div>
      </div>
      {error && <div className="alert error">{error}</div>}
      {post ? (
        <BlogForm initialValues={post} submitLabel={saving ? 'Saving...' : 'Update Post'} onSubmit={handleSubmit} />
      ) : (
        <div className="alert">No post found for this ID.</div>
      )}
    </section>
  )
}
