import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import CreatePostPage from '../pages/CreatePostPage'
import EditPostPage from '../pages/EditPostPage'
import PostDetailsPage from '../pages/PostDetailsPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/create" element={<CreatePostPage />} />
      <Route path="/edit/:id" element={<EditPostPage />} />
      <Route path="/post/:id" element={<PostDetailsPage />} />
    </Routes>
  )
}
