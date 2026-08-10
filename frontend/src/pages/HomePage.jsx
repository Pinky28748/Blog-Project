import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchPosts, deletePost } from '../services/api'
import BlogList from '../components/BlogList'
import Pagination from '../components/Pagination'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'

const DEFAULT_LIMIT = 5

export default function HomePage() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [searchValues, setSearchValues] = useState({ title: '', author: '' })
  const [filters, setFilters] = useState({ title: '', author: '' })
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deletePostId, setDeletePostId] = useState(null)

  useEffect(() => {
    async function loadPosts() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchPosts({
          page,
          limit: DEFAULT_LIMIT,
          title: filters.title,
          author: filters.author,
        })
        setPosts(data.posts || [])
        setTotalPages(data.totalPages || 1)
      } catch (err) {
        setError(err.message || 'Failed to load posts')
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [page, filters])

  const handleSearch = (event) => {
    event.preventDefault()
    setPage(1)
    setFilters(searchValues)
  }

  const handleClear = () => {
    setSearchValues({ title: '', author: '' })
    setFilters({ title: '', author: '' })
    setPage(1)
  }

  const handleDeleteClick = (id) => {
    setDeletePostId(id)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = async () => {
    setDeleteDialogOpen(false)

    try {
      await deletePost(deletePostId)
      setPosts((current) => current.filter((post) => (post._id ?? post.id) !== deletePostId))
      setDeletePostId(null)
    } catch (err) {
      setError(err.message || 'Delete failed')
    }
  }

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false)
    setDeletePostId(null)
  }

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h2>Latest Blog Posts</h2>
          <p>Browse recent posts, filter by title or author, and manage your blog content.</p>
        </div>
        <button className="button primary" type="button" onClick={() => navigate('/create')}>
          Write New Post
        </button>
      </div>

      <form className="filter-form" onSubmit={handleSearch}>
        <label>
          Title
          <input
            value={searchValues.title}
            onChange={(event) => setSearchValues((current) => ({ ...current, title: event.target.value }))}
            placeholder="Search by title"
          />
        </label>
        <label>
          Author
          <input
            value={searchValues.author}
            onChange={(event) => setSearchValues((current) => ({ ...current, author: event.target.value }))}
            placeholder="Search by author"
          />
        </label>
        <div className="filter-actions">
          <button className="button" type="submit">
            Search
          </button>
          <button className="button secondary" type="button" onClick={handleClear}>
            Clear
          </button>
        </div>
      </form>

      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Delete post?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this post? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {error && <div className="alert error">{error}</div>}
      {loading ? (
        <div className="loader">Loading posts…</div>
      ) : (
        <>
          <BlogList posts={posts} onEdit={(id) => navigate(`/edit/${id}`)} onDelete={handleDeleteClick} />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPrevious={() => setPage((current) => Math.max(1, current - 1))}
            onNext={() => setPage((current) => Math.min(totalPages, current + 1))}
          />
        </>
      )}
    </section>
  )
}
