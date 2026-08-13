'use client'

import { useAuth } from '@/providers/auth-provider'
import { useRouter } from 'next/navigation'
import { AiOutlinePlus, AiOutlineLogout } from 'react-icons/ai'

interface HeaderProps {
  onNewCamera: () => void
}

export default function Header({ onNewCamera }: HeaderProps) {
  const { user, signOut } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await signOut()
    router.push('/auth')
  }

  return (
    <header className="bg-gradient-to-r from-dark-800 to-dark-700 border-b border-dark-700 sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div>
            <h1 className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
              Cameras
            </h1>
            <p className="text-xs text-gray-400">Professional Security Dashboard</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* New Camera Button */}
            <button
              onClick={onNewCamera}
              className="btn btn-primary flex items-center gap-2"
            >
              <AiOutlinePlus /> Nova Câmera
            </button>

            {/* User Menu */}
            <div className="flex items-center gap-3">
              <div className="text-right text-sm">
                <p className="text-gray-100 font-medium">{user?.email}</p>
                <p className="text-xs text-gray-400">Usuário</p>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="btn btn-secondary btn-small flex items-center gap-1"
                title="Logout"
              >
                <AiOutlineLogout /> Sair
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
