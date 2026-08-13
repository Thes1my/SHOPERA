'use client'

import { useEffect, useState } from 'react'
import { MessageSquare, Trash2, Inbox } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

type ContactMessage = {
  id: string
  name?: string | null
  contact_info?: string | null
  subject?: string | null
  message?: string | null
  created_at?: string | null
}

export default function AdminContactPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const fetchMessages = async () => {
    setLoading(true)
    setError('')

    const { data, error } = await supabase
      .from('contacts')
      .select('id, name, contact_info, subject, message, created_at')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message || 'Impossible de charger les messages depuis Supabase.')
      setLoading(false)
      return
    }

    setMessages((data as ContactMessage[]) || [])
    setLoading(false)
  }

  useEffect(() => {
    void fetchMessages()
  }, [])

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    const { error } = await supabase.from('contacts').delete().eq('id', id)

    if (error) {
      setError(error.message || 'Impossible de supprimer ce message.')
      setDeletingId(null)
      return
    }

    await fetchMessages()
    setDeletingId(null)
  }

  const formatDate = (value?: string | null) => {
    if (!value) return '—'
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return '—'
    return date.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white">Messages de contact</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Consultez les messages reçus depuis le formulaire de contact et supprimez ceux déjà traités.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-sm text-zinc-300">
          <MessageSquare className="h-4 w-4 text-emerald-400" />
          {messages.length} message{messages.length > 1 ? 's' : ''}
        </div>
      </div>

      {error ? (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center text-zinc-400">
          Chargement des messages...
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/50 p-10 text-center">
          <Inbox className="mx-auto h-10 w-10 text-zinc-600" />
          <h2 className="mt-4 text-lg font-medium text-white">Aucun message pour le moment</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Les nouveaux messages apparaîtront ici dès qu’ils seront envoyés depuis la page de contact.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50">
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-800">
              <thead className="bg-zinc-950/80">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">Nom</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">Contact</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">Sujet</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">Message</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-400">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {messages.map((message) => (
                  <tr key={message.id} className="align-top text-sm text-zinc-300">
                    <td className="px-4 py-4 font-medium text-white">{message.name || '—'}</td>
                    <td className="px-4 py-4">{message.contact_info || '—'}</td>
                    <td className="px-4 py-4">{message.subject || '—'}</td>
                    <td className="max-w-[320px] px-4 py-4 whitespace-pre-wrap text-zinc-400">{message.message || '—'}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-zinc-400">{formatDate(message.created_at)}</td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => void handleDelete(message.id)}
                        disabled={deletingId === message.id}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Trash2 className="h-4 w-4" />
                        {deletingId === message.id ? 'Suppression...' : 'Supprimer'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-zinc-800 md:hidden">
            {messages.map((message) => (
              <div key={message.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-white">{message.name || '—'}</p>
                    <p className="text-sm text-zinc-400">{message.contact_info || '—'}</p>
                  </div>
                  <button
                    onClick={() => void handleDelete(message.id)}
                    disabled={deletingId === message.id}
                    className="rounded-lg border border-red-500/30 bg-red-500/10 p-2 text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="text-sm">
                  <p className="text-zinc-400">Sujet</p>
                  <p className="text-white">{message.subject || '—'}</p>
                </div>
                <div className="text-sm">
                  <p className="text-zinc-400">Message</p>
                  <p className="whitespace-pre-wrap text-zinc-300">{message.message || '—'}</p>
                </div>
                <div className="text-xs text-zinc-500">{formatDate(message.created_at)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
