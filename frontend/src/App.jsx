import { Link } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>My Blog</h1>
          <p>Share stories, ideas, and updates in your personal blog feed.</p>
        </div>
        <nav className="app-nav">
          <Link to="/">Home</Link>
          <Link to="/create">Write Post</Link>
        </nav>
      </header>
      <main className="app-main">
        <AppRoutes />
      </main>
    </div>
  )
}

export default App
