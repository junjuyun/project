import type { Message } from '../types'

export default function MessageItem({ message }: { message: Message }) {
  const time = new Date(message.created_at).toLocaleString([], {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <li className='flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700'>
        {message.author.charAt(0).toUpperCase()}
      </div>
      <div className='min-w-0'>
        <div className='flex flex-wrap items-baseline gap-x-2'>
          <span className='font-semibold text-slate-900'>{message.author}</span>
          <span className='text-xs text-slate-400'>{time}</span>
        </div>
        <p className='mt-1 whitespace-pre-wrap break-words text-slate-700'>
          {message.content}
        </p>
      </div>
    </li>
  )
}
