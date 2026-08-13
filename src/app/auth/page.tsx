'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createSupabaseClient } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'

export default function AuthPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createSupabaseClient()

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      toast.success('Login successful!')
      router.push('/')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to sign in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Cameras</h1>
          <p className="text-gray-400">Professional Security Dashboard</p>
        </div>

        {/* Form Card */}
        <div className="card shadow-2xl">
          <h2 className="text-2xl font-bold mb-6">Login</h2>

          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="form-group">
              <label className="label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label className="label">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary flex items-center justify-center gap-2 mt-6"
            >
              {loading ? (
                <>
                  <AiOutlineLoading3Quarters className="animate-spin" />
                  Entrando...
                </>
              ) : (
                'Entrar'
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-dark-700 text-center">
            <p className="text-sm text-gray-400">
              Não tem uma conta?{' '}
              <a href="#" className="text-blue-400 hover:text-blue-300">
                Entre em contato com suporte
              </a>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-12 grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold"></p>
            <p className="text-sm text-gray-400">Gerenciar câmeras</p>
          </div>
          <div>
            <p className="text-2xl font-bold"> </p>
            <p className="text-sm text-gray-400">Detecção de movimento</p>
          </div>
          <div>
            <p className="text-2xl font-bold"></p>
            <p className="text-sm text-gray-400">Armazenamento seguro</p>
          </div>
          <div>
            <p className="text-2xl font-bold"> </p>
            <p className="text-sm text-gray-400">Análise em tempo real</p>
          </div>
        </div>
      </div>
    </div>
  )
}
