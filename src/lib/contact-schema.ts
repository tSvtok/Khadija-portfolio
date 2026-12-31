export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  consent: boolean
  website: string
}

export type ContactField = 'name' | 'email' | 'subject' | 'message' | 'consent'
export type ContactErrors = Partial<Record<ContactField, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function normalizeContact(input: unknown): ContactPayload {
  const record =
    typeof input === 'object' && input !== null ? (input as Record<string, unknown>) : {}

  return {
    name: typeof record.name === 'string' ? record.name.trim().slice(0, 120) : '',
    email: typeof record.email === 'string' ? record.email.trim().slice(0, 254) : '',
    subject: typeof record.subject === 'string' ? record.subject.trim().slice(0, 180) : '',
    message: typeof record.message === 'string' ? record.message.trim().slice(0, 5000) : '',
    consent: record.consent === true,
    website: typeof record.website === 'string' ? record.website.trim().slice(0, 200) : '',
  }
}

export function validateContact(input: unknown): {
  data: ContactPayload
  errors: ContactErrors
  valid: boolean
} {
  const data = normalizeContact(input)
  const errors: ContactErrors = {}

  if (data.name.length < 2) {
    errors.name = 'Indiquez votre nom (2 caractères minimum).'
  }

  if (!EMAIL_PATTERN.test(data.email)) {
    errors.email = 'Entrez une adresse e-mail valide.'
  }

  if (data.subject.length < 3) {
    errors.subject = 'Ajoutez un sujet (3 caractères minimum).'
  }

  if (data.message.length < 20) {
    errors.message = 'Écrivez un message de 20 caractères minimum.'
  }

  if (!data.consent) {
    errors.consent = 'Cochez cette case pour accepter que votre message soit utilisé pour vous répondre.'
  }

  return { data, errors, valid: Object.keys(errors).length === 0 }
}
