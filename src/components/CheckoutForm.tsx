import React, { useState } from 'react'
import { formatCurrency } from '../utils/format'
import translations from '../i18n/translations'

interface Props {
  lang: 'en' | 'de'
  subtotal: number
  onSuccess: (orderId: string) => void
}

export default function CheckoutForm({ lang, subtotal, onSuccess }: Props) {
  const t = translations[lang]
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [postal, setPostal] = useState('')
  const [country, setCountry] = useState('')

  const [card, setCard] = useState('4242424242424242')
  const [expiry, setExpiry] = useState('12/28')
  const [cvc, setCvc] = useState('123')

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  function validate() {
    const err: Record<string, string> = {}
    if (!name) err.name = t.validation.required
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) err.email = t.validation.email
    if (!address) err.address = t.validation.required
    if (!city) err.city = t.validation.required
    if (!postal || postal.length < 3) err.postal = t.validation.postal
    if (!card || card.replace(/\s+/g, '').length < 12) err.card = t.validation.card
    setErrors(err)
    return Object.keys(err).length === 0
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    // simulate payment processing
    await new Promise(res => setTimeout(res, 1200))
    // accept demo card numbers only (we'll treat anything starting with 4 as accepted)
    if (!card.replace(/\s+/g, '').startsWith('4')) {
      setLoading(false)
      setErrors({ card: 'Card declined (demo)' })
      return
    }
    const orderId = 'ORD-' + Math.random().toString(36).substring(2, 9).toUpperCase()
    onSuccess(orderId)
  }

  return (
    <form onSubmit={submit} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
      <h2 className="text-lg font-bold mb-4">{t.checkout.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs">{t.checkout.name}</label>
          <input value={name} onChange={e => setName(e.target.value)} className="w-full mt-1 px-3 py-2 rounded border" />
          {errors.name && <div className="text-sm text-red-500">{errors.name}</div>}
        </div>
        <div>
          <label className="text-xs">{t.checkout.email}</label>
          <input value={email} onChange={e => setEmail(e.target.value)} className="w-full mt-1 px-3 py-2 rounded border" />
          {errors.email && <div className="text-sm text-red-500">{errors.email}</div>}
        </div>

        <div className="md:col-span-2">
          <label className="text-xs">{t.checkout.address}</label>
          <input value={address} onChange={e => setAddress(e.target.value)} className="w-full mt-1 px-3 py-2 rounded border" />
          {errors.address && <div className="text-sm text-red-500">{errors.address}</div>}
        </div>

        <div>
          <label className="text-xs">{t.checkout.city}</label>
          <input value={city} onChange={e => setCity(e.target.value)} className="w-full mt-1 px-3 py-2 rounded border" />
          {errors.city && <div className="text-sm text-red-500">{errors.city}</div>}
        </div>
        <div>
          <label className="text-xs">{t.checkout.postal}</label>
          <input value={postal} onChange={e => setPostal(e.target.value)} className="w-full mt-1 px-3 py-2 rounded border" />
          {errors.postal && <div className="text-sm text-red-500">{errors.postal}</div>}
        </div>
        <div className="md:col-span-2">
          <label className="text-xs">{t.checkout.country}</label>
          <input value={country} onChange={e => setCountry(e.target.value)} className="w-full mt-1 px-3 py-2 rounded border" />
        </div>

        <div className="md:col-span-2">
          <h3 className="font-semibold mt-2">{t.checkout.payment}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
            <div className="md:col-span-2">
              <label className="text-xs">{t.checkout.cardNumber}</label>
              <input value={card} onChange={e => setCard(e.target.value)} className="w-full mt-1 px-3 py-2 rounded border" />
            </div>
            <div>
              <label className="text-xs">{t.checkout.expiry}</label>
              <input value={expiry} onChange={e => setExpiry(e.target.value)} className="w-full mt-1 px-3 py-2 rounded border" />
            </div>
            <div>
              <label className="text-xs">{t.checkout.cvc}</label>
              <input value={cvc} onChange={e => setCvc(e.target.value)} className="w-full mt-1 px-3 py-2 rounded border" />
            </div>
            {errors.card && <div className="text-sm text-red-500 md:col-span-3">{errors.card}</div>}
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="flex items-center justify-between mt-2">
            <div className="text-sm text-gray-600">{t.checkout.title}</div>
            <div className="text-lg font-bold">{formatCurrency(subtotal)}</div>
          </div>
          <p className="text-xs text-gray-500 mt-1">Use demo card starting with 4 (e.g. 4242 4242 4242 4242)</p>
        </div>

        <div className="md:col-span-2">
          <button type="submit" disabled={loading} className="w-full bg-cta text-white px-4 py-2 rounded mt-3">
            {loading ? t.checkout.processing : t.checkout.pay}
          </button>
        </div>
      </div>
    </form>
  )
}
