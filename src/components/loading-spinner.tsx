'use client'

import { AiOutlineLoading3Quarters } from 'react-icons/ai'

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <AiOutlineLoading3Quarters className="text-4xl text-blue-500 animate-spin mx-auto mb-4" />
        <p className="text-gray-400">Carregando...</p>
      </div>
    </div>
  )
}
