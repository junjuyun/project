import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Message } from '../types'

export function useMessages() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(({ data, error }) => {
        if (!active) return
        if (error) setError(error.message)
        else setMessages(data as Message[])
        setLoading(false)
      })

    const channel = supabase
      .channel('public:messages')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages' },
        (payload) => {
          const incoming = payload.new as Message
          setMessages((previous) =>
            previous.some((message) => message.id === incoming.id)
              ? previous
              : [incoming, ...previous],
          )
        },
      )
      .subscribe()

    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [])

  const postMessage = useCallback(async (author: string, content: string) => {
    const { error } = await supabase.from('messages').insert({ author, content })
    return error ? error.message : null
  }, [])

  const editMessage = useCallback(async (id: string, content: string) => {
    const { data, error } = await supabase
      .from('messages')
      .update({ content })
      .eq('id', id)
      .select('id')
      .maybeSingle()

    if (error) return error.message
    if (!data) return 'Message not found or editing is not allowed.'

    setMessages((previous) =>
      previous.map((message) =>
        message.id === id ? { ...message, content } : message,
      ),
    )
    return null
  }, [])

  const deleteMessage = useCallback(async (id: string) => {
    const { data, error } = await supabase
      .from('messages')
      .delete()
      .eq('id', id)
      .select('id')
      .maybeSingle()

    if (error) return error.message
    if (!data) return 'Message not found or deleting is not allowed.'

    setMessages((previous) => previous.filter((message) => message.id !== id))
    return null
  }, [])

  return {
    messages,
    loading,
    error,
    postMessage,
    editMessage,
    deleteMessage,
  }
}