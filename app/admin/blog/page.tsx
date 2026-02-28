
'use client'

import { useState } from 'react'

export default function AdminBlog() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  async function createPost() {
    await fetch('/api/blog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, slug: title.toLowerCase().replace(/ /g, '-'), content })
    })
    alert('Post created')
  }

  return (
    <div className="max-w-2xl mx-auto py-20 space-y-4">
      <h1 className="text-3xl font-bold">Blog Verwaltung</h1>
      <input
        placeholder="Titel"
        className="w-full border p-3 rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Inhalt"
        className="w-full border p-3 rounded h-40"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button
        onClick={createPost}
        className="bg-slate-900 text-white px-6 py-3 rounded"
      >
        Speichern
      </button>
    </div>
  )
}
