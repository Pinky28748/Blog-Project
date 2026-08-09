const BASE_URL = 'http://localhost:3000/api/blogs'

async function request(url, options = {}) {
  const response = await fetch(url, options)
  const body = await response.json().catch(() => null)
  if (!response.ok) {
    const error = body?.message || response.statusText || 'Request failed'
    throw new Error(error)
  }
  return body
}

export function fetchPosts(params = {}) {
  const query = new URLSearchParams(params).toString()
  return request(`${BASE_URL}?${query}`)
}

export function fetchPostById(id) {
  return request(`${BASE_URL}/${id}`)
}

export function createPost(data) {
  return request(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export function updatePost(id, data) {
  return request(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export function deletePost(id) {
  return request(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
}
