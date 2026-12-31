'use client'

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowRightIcon, CheckIcon, MailIcon } from '@/components/ui/Icons'
import { siteConfig } from '@/data/site'
import {
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactPayload,
} from '@/lib/contact-schema'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const EMPTY_FORM: ContactPayload = {
  name: '',
  email: '',
  subject: '',
  message: '',
  consent: false,
  website: '',
}

interface ApiResponse {
  ok?: boolean
  error?: string
  fields?: ContactErrors
}

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(EMPTY_FORM)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [serverMessage, setServerMessage] = useState('')
  const summaryRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  function updateField<K extends keyof ContactPayload>(field: K, value: ContactPayload[K]) {
    setValues((previous) => ({ ...previous, [field]: value }))

    if (field !== 'website') {
      const errorField = field as ContactField
      if (errors[errorField]) {
        setErrors((previous) => {
          const next = { ...previous }
          delete next[errorField]
          return next
        })
      }
    }

    if (status === 'error') {
      setStatus('idle')
      setServerMessage('')
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validation = validateContact(values)
    if (!validation.valid) {
      setErrors(validation.errors)
      setStatus('idle')
      setServerMessage('')
      window.requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }

    setStatus('submitting')
    setErrors({})
    setServerMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
      })

      const payload = (await response.json().catch(() => ({}))) as ApiResponse

      if (!response.ok || !payload.ok) {
        if (payload.fields) setErrors(payload.fields)

        if (payload.error === 'EMAIL_NOT_CONFIGURED') {
          setServerMessage(
            `Le formulaire n’est pas encore configuré. Écrivez-moi directement à ${siteConfig.email}.`,
          )
        } else {
          setServerMessage(
            payload.error ??
              `L’envoi a échoué. Réessayez ou écrivez-moi à ${siteConfig.email}.`,
          )
        }

        setStatus('error')
        window.requestAnimationFrame(() => summaryRef.current?.focus())
        return
      }

      setStatus('success')
      setValues(EMPTY_FORM)
    } catch {
      setServerMessage(
        `Impossible de joindre le serveur. Vérifiez votre connexion ou écrivez à ${siteConfig.email}.`,
      )
      setStatus('error')
      window.requestAnimationFrame(() => summaryRef.current?.focus())
    }
  }

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex min-h-[28rem] flex-col items-start justify-center py-6 outline-none"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-sakura/30 bg-crimson/15 text-sakura">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h2 className="display-title mt-6 text-4xl text-paper sm:text-5xl">Message envoyé.</h2>
        <p className="body-copy mt-4 max-w-lg text-pretty">
          Merci pour votre message. Je vous réponds dès que possible à l’adresse que vous avez
          indiquée.
        </p>
        <button
          type="button"
          className="btn btn-secondary mt-8"
          onClick={() => {
            setStatus('idle')
            setServerMessage('')
          }}
        >
          Envoyer un autre message
        </button>
      </div>
    )
  }

  const errorList = Object.values(errors).filter((message): message is string => Boolean(message))
  const hasErrorSummary = errorList.length > 0 || Boolean(serverMessage)

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Formulaire de contact">
      <div className="flex items-start gap-4">
        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sakura/20 bg-crimson/10 text-sakura sm:flex">
          <MailIcon className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-display text-3xl font-medium leading-tight text-paper sm:text-4xl">
            Envoyer un message
          </h2>
          <p className="body-copy mt-2 text-sm">
            Tous les champs sont obligatoires. Le message fait au moins 20 caractères.
          </p>
        </div>
      </div>

      {hasErrorSummary ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 rounded-xl border border-[#ff8d9a]/40 bg-crimson/10 p-4 outline-none"
        >
          <p className="text-sm font-semibold text-[#ffd7df]">
            {serverMessage || 'Corrigez les champs indiqués avant d’envoyer.'}
          </p>
          {errorList.length > 0 ? (
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-paper/75">
              {errorList.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="form-label">
            Nom <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('name', event.target.value)}
            className="form-field"
            placeholder="Votre nom"
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name ? (
            <p id="name-error" className="mt-2 text-sm text-[#ffb4bc]">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="form-label">
            E-mail <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            required
            value={values.email}
            onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('email', event.target.value)}
            className="form-field"
            placeholder="vous@exemple.com"
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email ? (
            <p id="email-error" className="mt-2 text-sm text-[#ffb4bc]">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className="form-label">
          Sujet <span aria-hidden="true">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          autoComplete="off"
          required
          value={values.subject}
          onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('subject', event.target.value)}
          className="form-field"
          placeholder="Opportunité, projet, question…"
          aria-invalid={errors.subject ? 'true' : undefined}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
        />
        {errors.subject ? (
          <p id="subject-error" className="mt-2 text-sm text-[#ffb4bc]">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="form-label">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={7}
          required
          value={values.message}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => updateField('message', event.target.value)}
          className="form-field resize-y"
          placeholder="Bonjour Khadija, je vous contacte au sujet de…"
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'message-error' : 'message-help'}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-sm text-[#ffb4bc]">
            {errors.message}
          </p>
        ) : (
          <p id="message-help" className="mt-2 text-xs text-paper/55">
            {values.message.trim().length} caractère{values.message.trim().length > 1 ? 's' : ''} ·
            20 minimum
          </p>
        )}
      </div>

      {/* Pot de miel : invisible pour les humains, ignoré par les lecteurs d’écran. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Site web</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('website', event.target.value)}
        />
      </div>

      <div className="mt-5">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event: ChangeEvent<HTMLInputElement>) => updateField('consent', event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#C1121F]"
            aria-invalid={errors.consent ? 'true' : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
          />
          <label htmlFor="consent" className="text-sm leading-relaxed text-paper/75">
            J’accepte que mon nom, mon e-mail et mon message soient utilisés uniquement pour me
            répondre. <span aria-hidden="true">*</span>
          </label>
        </div>
        {errors.consent ? (
          <p id="consent-error" className="mt-2 text-sm text-[#ffb4bc]">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'submitting'}>
          {status === 'submitting' ? (
            <>
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
              Envoi en cours…
            </>
          ) : (
            <>
              Envoyer le message
              <ArrowRightIcon className="h-4 w-4" />
            </>
          )}
        </button>
        <p className="text-xs leading-relaxed text-paper/55">
          Ou par e-mail :{' '}
          <a href={`mailto:${siteConfig.email}`} className="link-inline break-all">
            {siteConfig.email}
          </a>
        </p>
      </div>
    </form>
  )
}
