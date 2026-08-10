import { Link } from 'react-router-dom'

function formatDate(value) {
  if (!value) return null
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function BlogList({ posts, onEdit, onDelete }) {
  if (!posts || posts.length === 0) {
    return <p className="empty-state">No posts found. Please add a new post or change the filter.</p>
  }

  return (
    <div className="blog-grid">
      {posts.map((post) => (
        <article className="post-card" key={post._id ?? post.id}>
          <div className="post-card-body">
            <h3>{post.title}</h3>
            <p className="post-meta">
              {formatDate(post.createdAt) ? `${formatDate(post.createdAt)} · ` : ''}
              {post.author || 'Unknown author'}
            </p>
            <p className="post-excerpt">
              {post.content ? `${post.content.slice(0, 150).trim()}${post.content.length > 150 ? '...' : ''}` : 'No preview available.'}
            </p>
          </div>
          <div className="post-card-actions">
            <Link to={`/post/${post._id ?? post.id}`} className="button secondary">
              Read
            </Link>
            <button className="button" type="button" onClick={() => onEdit(post._id ?? post.id)}>
              Edit
            </button>
            <button className="button danger" type="button" onClick={() => onDelete(post._id ?? post.id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
