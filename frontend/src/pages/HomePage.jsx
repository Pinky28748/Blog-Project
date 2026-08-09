import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchPosts, deletePost } from '../services/api'
import BlogList from '../components/BlogList'
import Pagination from '../components/Pagination'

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

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return
    }

    try {
      await deletePost(id)
      setPosts((current) => current.filter((post) => (post._id ?? post.id) !== id))
    } catch (err) {
      setError(err.message || 'Delete failed')
    }
  }

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h2>Blog list</h2>
          <p>Use filters and pagination to browse the posts from your backend.</p>
        </div>
        <button className="button primary" type="button" onClick={() => navigate('/create')}>
          Create New Post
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

      {error && <div className="alert error">{error}</div>}
      {loading ? (
        <div className="loader">Loading posts…</div>
      ) : (
        <>
          <BlogList posts={posts} onEdit={(id) => navigate(`/edit/${id}`)} onDelete={handleDelete} />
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
