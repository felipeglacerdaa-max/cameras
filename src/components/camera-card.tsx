'use client'

import { Camera } from '@/types'
import { useState } from 'react'
import { AiOutlineEdit, AiOutlineDelete, AiOutlineWifi, AiOutlineWifiOff } from 'react-icons/ai'
import toast from 'react-hot-toast'

interface CameraCardProps {
  camera: Camera
  onEdit: (camera: Camera) => void
  onDelete: () => void
}

export default function CameraCard({ camera, onEdit, onDelete }: CameraCardProps) {
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this camera?')) return

    setDeleting(true)
    try {
      const response = await fetch(`/api/cameras/${camera.id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete')

      toast.success('Camera deleted')
      onDelete()
    } catch (error) {
      toast.error('Failed to delete camera')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="card group hover:border-blue-500 hover:shadow-lg transition-all">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white">{camera.name}</h3>
          <p className="text-sm text-gray-400">{camera.sector}</p>
        </div>

        {/* Status Badge */}
        <div
          className={`flex items-center gap-1 badge ${
            camera.status === 'online' ? 'badge-success' : 'badge-danger'
          }`}
        >
          {camera.status === 'online' ? (
            <AiOutlineWifi className="text-lg" />
          ) : (
            <AiOutlineWifiOff className="text-lg" />
          )}
          <span className="capitalize">{camera.status}</span>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-2 text-sm text-gray-400 mb-4 pb-4 border-b border-dark-700">
        <p>
          <span className="text-gray-300 font-medium">Serial:</span> {camera.serial}
        </p>
        <p>
          <span className="text-gray-300 font-medium">MAC:</span> {camera.mac}
        </p>
        <p>
          <span className="text-gray-300 font-medium">IP:</span> {camera.ip}
        </p>
        {camera.model && (
          <p>
            <span className="text-gray-300 font-medium">Model:</span> {camera.model}
          </p>
        )}
      </div>

      {/* Motion Detection Badge */}
      {camera.motion_detection_enabled && (
        <div className="mb-4">
          <div className="badge badge-info">Motion Detection Enabled</div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(camera)}
          className="flex-1 btn btn-secondary btn-small flex items-center justify-center gap-2"
        >
          <AiOutlineEdit /> Edit
        </button>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex-1 btn btn-danger btn-small flex items-center justify-center gap-2"
        >
          <AiOutlineDelete /> {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  )
}
