'use client'

import { Camera } from '@/types'
import CameraCard from './camera-card'

interface CameraGridProps {
  cameras: Camera[]
  onEdit: (camera: Camera) => void
  onDelete: () => void
}

export default function CameraGrid({ cameras, onEdit, onDelete }: CameraGridProps) {
  return (
    <div className="grid-cameras mt-8">
      {cameras.map((camera) => (
        <CameraCard
          key={camera.id}
          camera={camera}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
