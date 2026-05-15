import { useState, useRef } from 'react'

const GREETINGS = ['Hello', 'Hi', 'Hey', 'Howdy', 'Hola', 'Bonjour', 'Ciao', 'Namaste']

function getGreeting(name: string) {
  const idx = name.length % GREETINGS.length
  return GREETINGS[idx]
}

export default function App() {
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (trimmed) setSubmitted(trimmed)
  }

  function handleReset() {
    setSubmitted('')
    setName('')
    setTimeout(() => inputRef.current?.focus(), 0)
  }

  const greeting = submitted ? getGreeting(submitted) : ''

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {!submitted ? (
          <div className="bg-white rounded-3xl shadow-xl p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Hello!</h1>
              <p className="text-gray-500 text-sm">What's your name?</p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                ref={inputRef}
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
                autoFocus
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition"
              />
              <button
                type="submit"
                disabled={!name.trim()}
                className="w-full py-3 rounded-xl bg-violet-600 text-white font-semibold text-base hover:bg-violet-700 active:scale-95 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Say hello
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-8 flex flex-col gap-6 text-center">
            <div className="text-6xl select-none">👋</div>
            <div className="flex flex-col gap-2">
              <p className="text-violet-500 font-medium text-sm uppercase tracking-widest">{greeting},</p>
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight break-words">{submitted}!</h1>
              <p className="text-gray-400 text-sm mt-1">Great to meet you.</p>
            </div>
            <button
              onClick={handleReset}
              className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 font-medium text-base hover:bg-gray-50 active:scale-95 transition"
            >
              Say hello to someone else
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
