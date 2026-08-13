import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { supabaseServer } from '@/lib/supabase/server'

const CONTACT_EMAIL = 'sofiougour2007@gmail.com'
const CONTACT_FROM = 'Shopera Contact <onboarding@resend.dev>'

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)

    if (!body) {
      return NextResponse.json({ error: 'Payload invalide.' }, { status: 400 })
    }

    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const contact = typeof body.contact === 'string' ? body.contact.trim() : ''
    const subject = typeof body.subject === 'string' ? body.subject.trim() : ''
    const message = typeof body.message === 'string' ? body.message.trim() : ''

    if (!name || !contact || !subject || !message) {
      return NextResponse.json({ error: 'Tous les champs sont obligatoires.' }, { status: 400 })
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('[contact] RESEND_API_KEY manquante : ajoute RESEND_API_KEY dans .env.local puis redémarre le serveur.')
      return NextResponse.json({ error: "Configuration email manquante côté serveur." }, { status: 500 })
    }

    const resend = new Resend(process.env.RESEND_API_KEY)

    const { error: emailError } = await resend.emails.send({
      from: CONTACT_FROM,
      to: [CONTACT_EMAIL],
      subject: `[Contact SHOPERA] ${subject}`,
      text: [
        `Nom : ${name}`,
        `Contact : ${contact}`,
        `Sujet : ${subject}`,
        '',
        'Message :',
        message,
      ].join('\n'),
    })

    if (emailError) {
      console.error('Contact email failed:', emailError)
      return NextResponse.json({ error: "Impossible d'envoyer le message." }, { status: 500 })
    }

    const { error: insertError } = await supabaseServer.from('contacts').insert([{
      name,
      contact_info: contact,
      subject,
      message,
    }])

    if (insertError) {
      console.error('[contact] Enregistrement en base échoué :', insertError.message)
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[contact] Erreur inattendue :', (error as Error)?.message || error)
    return NextResponse.json({ error: "Impossible d'envoyer le message." }, { status: 500 })
  }
}
