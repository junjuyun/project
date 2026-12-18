import { useState } from 'react'
import type { Message } from '../types'

type Props = {
  message: Message
  onEdit: (id: string, content: string) => Promise<string | null>
  onDelete: (id: string) => Promise<string | null>
}

export default function MessageItem({ message, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(message.content)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const time = new Date(message.created_at).toLocaleString([], {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setError('Could not copy. Check clipboard permissions and try again.')
    }
  }

  async function handleSave() {
    const content = draft.trim()
    if (!content) {
      setError('A message cannot be empty.')
      return
    }

    setBusy(true)
    setError(null)
    const result = await onEdit(message.id, content)
    setBusy(false)

    if (result) {
      setError(result)
      return
    }
    setEditing(false)
  }

  async function handleDelete() {
    if (!window.confirm('Delete this message? This cannot be undone.')) return

    setBusy(true)
    setError(null)
    const result = await onDelete(message.id)
    setBusy(false)
    if (result) setError(result)
  }

  function handleCancel() {
    setDraft(message.content)
    setError(null)
    setEditing(false)
  }

  return (
    <li className='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='flex gap-3'>
        <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700'>
          {message.author.charAt(0).toUpperCase()}
        </div>
        <div className='min-w-0 flex-1'>
          <div className='flex flex-wrap items-baseline gap-x-2'>
            <span className='font-semibold text-slate-900'>{message.author}</span>
            <span className='text-xs text-slate-400'>{time}</span>
          </div>

          {editing ? (
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={500}
              rows={3}
              aria-label='Edit message'
              className='mt-2 w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
            />
          ) : (
            <p className='mt-1 whitespace-pre-wrap break-words text-slate-700'>
              {message.content}
            </p>
          )}

          <div className='mt-3 flex flex-wrap gap-2'>
            <button
              type='button'
              onClick={handleCopy}
              className='rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50'
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
            {editing ? (
              <>
                <button
                  type='button'
                  onClick={handleSave}
                  disabled={busy || !draft.trim()}
                  className='rounded-md bg-indigo-600 px-3 py-1 text-sm text-white hover:bg-indigo-700 disabled:opacity-50'
                >
                  {busy ? 'Saving...' : 'Save'}
                </button>
                <button
                  type='button'
                  onClick={handleCancel}
                  disabled={busy}
                  className='rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50'
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  type='button'
                  onClick={() => {
                    setDraft(message.content)
                    setError(null)
                    setEditing(true)
                  }}
                  disabled={busy}
                  className='rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50'
                >
                  Edit
                </button>
                <button
                  type='button'
                  onClick={handleDelete}
                  disabled={busy}
                  className='rounded-md border border-red-200 px-3 py-1 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50'
                >
                  {busy ? 'Deleting...' : 'Delete'}
                </button>
              </>
            )}
          </div>
          {error && <p className='mt-2 text-sm text-red-600'>{error}</p>}
        </div>
      </div>
    </li>
  )
}