import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { fetchPostById, deletePost } from '../services/api'

function formatDate(value) {
  if (!value) return null
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function PostDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return
    try {
      await deletePost(id)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Unable to delete post')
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
          <h2>Blog Post</h2>
          <p>Read the full article and update it from this page.</p>
        </div>
        <div className="detail-actions">
          <Link className="button" to={`/edit/${id}`}>
            Edit
          </Link>
          <button className="button danger" type="button" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>

      {error && <div className="alert error">{error}</div>}

      {post ? (
        <article className="post-detail-card">
          <h3>{post.title}</h3>
          <p className="post-meta">
            {formatDate(post.createdAt) ? `${formatDate(post.createdAt)} · ` : ''}
            {post.author || 'Unknown author'}
          </p>
          <div className="post-detail-content">{post.content}</div>
        </article>
      ) : (
        <div className="alert">No details available.</div>
      )}
    </section>
  )
}
