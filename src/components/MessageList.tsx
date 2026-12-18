import type { Message } from '../types'
import MessageItem from './MessageItem'

type Props = {
  messages: Message[]
  loading: boolean
  error: string | null
  onEdit: (id: string, content: string) => Promise<string | null>
  onDelete: (id: string) => Promise<string | null>
}

export default function MessageList({
  messages,
  loading,
  error,
  onEdit,
  onDelete,
}: Props) {
  if (loading) {
    return <p className='text-center text-slate-500'>Loading messages...</p>
  }
  if (error) {
    return <p className='text-center text-red-600'>Error: {error}</p>
  }
  if (messages.length === 0) {
    return (
      <p className='text-center text-slate-500'>
        No messages yet. Be the first!
      </p>
    )
  }

  return (
    <ul className='space-y-3'>
      {messages.map((message) => (
        <MessageItem
          key={message.id}
          message={message}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}