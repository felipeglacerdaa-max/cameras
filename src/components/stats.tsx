'use client'

import { Camera } from '@/types'
import StatCard from './stat-card'
import { MdVideocam, MdOnlinePrediction, MdOfflineBolt } from 'react-icons/md'

interface StatsProps {
  cameras: Camera[]
}

export default function Stats({ cameras }: StatsProps) {
  const online = cameras.filter((c) => c.status === 'online').length
  const offline = cameras.filter((c) => c.status === 'offline').length
  const withMotion = cameras.filter((c) => c.motion_detection_enabled).length

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total de Câmeras"
        value={cameras.length.toString()}
        icon={<MdVideocam />}
        color="blue"
      />
      <StatCard
        title="Online"
        value={online.toString()}
        icon={<MdOnlinePrediction />}
        color="green"
      />
      <StatCard
        title="Offline"
        value={offline.toString()}
        icon={<MdOfflineBolt />}
        color="red"
      />
      <StatCard
        title="Com Detecção"
        value={withMotion.toString()}
        icon={<span className="text-xl"></span>}
        color="violet"
      />
    </div>
  )
}
