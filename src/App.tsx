import MessageForm from './components/MessageForm'
import MessageList from './components/MessageList'
import { useMessages } from './hooks/useMessages'

export default function App() {
    const {
    messages,
    loading,
    error,
    postMessage,
    editMessage,
    deleteMessage,
  } = useMessages()

  return (
    <div className='min-h-screen bg-slate-50'>
      <header className='border-b border-slate-200 bg-white'>
        <div className='mx-auto max-w-2xl px-4 py-5'>
          <h1 className='text-2xl font-bold text-slate-900'>Message Board</h1>
          <p className='text-sm text-slate-500'>
            Say something. Everyone sees it instantly.
          </p>
        </div>
      </header>

      <main className='mx-auto max-w-2xl space-y-6 px-4 py-6'>
        <MessageForm onPost={postMessage} />
       <MessageList
          messages={messages}
          loading={loading}
          error={error}
          onEdit={editMessage}
          onDelete={deleteMessage}
        />
      </main>
    </div>
  )
}
