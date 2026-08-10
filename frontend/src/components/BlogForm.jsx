import { useEffect, useState } from 'react'

const emptyForm = {
  title: '',
  content: '',
  author: '',
}

export default function BlogForm({ initialValues = emptyForm, onSubmit, submitLabel }) {
  const [form, setForm] = useState(initialValues)

  useEffect(() => {
    setForm(initialValues)
  }, [initialValues])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      <label>
        Post title
        <input name="title" value={form.title} onChange={handleChange} required />
      </label>
      <label>
        Author
        <input name="author" value={form.author} onChange={handleChange} required />
      </label>
      <label>
        Body
        <textarea name="content" value={form.content} onChange={handleChange} required rows="8" />
      </label>
      <button className="button primary" type="submit">
        {submitLabel}
      </button>
    </form>
  )
}
