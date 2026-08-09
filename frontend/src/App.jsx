import { Link } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Blog Project</h1>
          <p>CRUD, filter, pagination, and backend API integration</p>
        </div>
        <nav className="app-nav">
          <Link to="/">Home</Link>
          <Link to="/create">Create Post</Link>
        </nav>
      </header>
      <main className="app-main">
        <AppRoutes />
      </main>
    </div>
  )
}

export default App
