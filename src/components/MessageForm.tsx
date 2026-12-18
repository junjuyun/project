import { useState, type FormEvent } from 'react'

type Props = {
  onPost: (author: string, content: string) => Promise<string | null>
}

const MAX_CONTENT = 500

export default function MessageForm({ onPost }: Props) {
  const [author, setAuthor] = useState(() => localStorage.getItem('author') ?? '')
  const [content, setContent] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const name = author.trim()
    const text = content.trim()
    if (!name || !text) return

    setSending(true)
    setError(null)
    const err = await onPost(name, text)
    setSending(false)

    if (err) {
      setError(err)
      return
    }
    localStorage.setItem('author', name)
    setContent('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'
    >
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        maxLength={30}
        placeholder='Your name'
        className='w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={MAX_CONTENT}
        rows={3}
        placeholder='Write a message...'
        className='w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
      />
      <div className='flex items-center justify-between'>
        <span className='text-xs text-slate-400'>
          {content.length}/{MAX_CONTENT}
        </span>
        <button
          type='submit'
          disabled={sending || !author.trim() || !content.trim()}
          className='rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50'
        >
          {sending ? 'Posting...' : 'Post'}
        </button>
      </div>
      {error && <p className='text-sm text-red-600'>{error}</p>}
    </form>
  )
}
