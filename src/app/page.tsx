'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/providers/auth-provider'
import { Camera, FilterOptions } from '@/types'
import CameraGrid from '@/components/camera-grid'
import CameraForm from '@/components/camera-form'
import FilterBar from '@/components/filter-bar'
import Stats from '@/components/stats'
import Header from '@/components/header'
import LoadingSpinner from '@/components/loading-spinner'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuth()
  const [cameras, setCameras] = useState<Camera[]>([])
  const [filteredCameras, setFilteredCameras] = useState<Camera[]>([])
  const [cameraLoading, setCameraLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null)
  const [filters, setFilters] = useState<FilterOptions>({})
  const [sectors, setSectors] = useState<string[]>([])

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth')
    }
  }, [isAuthenticated, isLoading, router])

  const fetchCameras = async () => {
    try {
      setCameraLoading(true)
      const response = await fetch('/api/cameras')
      if (!response.ok) throw new Error('Failed to fetch cameras')

      const data = await response.json()
      setCameras(data)

      // Extract unique sectors
      const uniqueSectors = [...new Set(data.map((c: Camera) => c.sector))]
      setSectors(uniqueSectors as string[])

      // Apply filters
      applyFilters(data, filters)
    } catch (error) {
      toast.error('Failed to load cameras')
      console.error(error)
    } finally {
      setCameraLoading(false)
    }
  }

  const applyFilters = (camerasToFilter: Camera[], currentFilters: FilterOptions) => {
    let result = camerasToFilter

    if (currentFilters.sector) {
      result = result.filter((c) => c.sector === currentFilters.sector)
    }

    if (currentFilters.status) {
      result = result.filter((c) => c.status === currentFilters.status)
    }

    if (currentFilters.search) {
      const search = currentFilters.search.toLowerCase()
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(search) ||
          c.serial.toLowerCase().includes(search) ||
          c.mac.toLowerCase().includes(search)
      )
    }

    setFilteredCameras(result)
  }

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters)
    applyFilters(cameras, newFilters)
  }

  const handleCameraAdded = () => {
    fetchCameras()
    setShowForm(false)
    toast.success('Camera added successfully!')
  }

  const handleCameraUpdated = () => {
    fetchCameras()
    setSelectedCamera(null)
    setShowForm(false)
    toast.success('Camera updated successfully!')
  }

  const handleCameraDeleted = () => {
    fetchCameras()
    setSelectedCamera(null)
    toast.success('Camera deleted successfully!')
  }

  useEffect(() => {
    if (isAuthenticated) {
      fetchCameras()
    }
  }, [isAuthenticated])

  if (isLoading || !isAuthenticated) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Header */}
      <Header onNewCamera={() => setShowForm(true)} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats */}
        <Stats cameras={cameras} />

        {/* Filter Bar */}
        <FilterBar
          sectors={sectors}
          onFilterChange={handleFilterChange}
          filters={filters}
        />

        {/* Loading State */}
        {cameraLoading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner />
          </div>
        ) : (
          <>
            {/* Camera Grid */}
            {filteredCameras.length > 0 ? (
              <CameraGrid
                cameras={filteredCameras}
                onEdit={(camera) => {
                  setSelectedCamera(camera)
                  setShowForm(true)
                }}
                onDelete={handleCameraDeleted}
              />
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-400 mb-4">No cameras found</p>
                <button
                  onClick={() => setShowForm(true)}
                  className="btn btn-primary"
                >
                  Add your first camera
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Camera Form Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold mb-4">
              {selectedCamera ? 'Edit Camera' : 'Add New Camera'}
            </h2>
            <CameraForm
              camera={selectedCamera || undefined}
              onSuccess={() =>
                selectedCamera ? handleCameraUpdated() : handleCameraAdded()
              }
              onClose={() => {
                setShowForm(false)
                setSelectedCamera(null)
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
