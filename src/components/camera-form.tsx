'use client'

import { Camera, CreateCameraInput } from '@/types'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'
import { MdSearch } from 'react-icons/md'

interface CameraFormProps {
  camera?: Camera
  onSuccess: () => void
  onClose: () => void
}

export default function CameraForm({ camera, onSuccess, onClose }: CameraFormProps) {
  const [loading, setLoading] = useState(false)
  const [discovering, setDiscovering] = useState(false)
  const [discoveryComplete, setDiscoveryComplete] = useState(false)
  const [discoveryError, setDiscoveryError] = useState('')
  const [formData, setFormData] = useState<CreateCameraInput>({
    name: camera?.name || '',
    serial: camera?.serial || '',
    mac: camera?.mac || '',
    ip: camera?.ip || '',
    sector: camera?.sector || '',
    model: camera?.model || '',
    url: camera?.url || '',
    obs: camera?.obs || '',
    motion_detection_enabled: camera?.motion_detection_enabled || false,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const canDiscoverIp = !!(formData.mac?.trim() || formData.serial?.trim())

  const handleDiscoverIp = async () => {
    if (!canDiscoverIp) {
      setDiscoveryError('Informe o MAC Address ou Serial Number para descobrir o IP.')
      toast.error('Informe o MAC Address ou Serial Number para descobrir o IP')
      return
    }

    setDiscovering(true)
    setDiscoveryError('')

    try {
      const response = await fetch('/api/cameras/discover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mac: formData.mac?.trim() || undefined,
          serial: formData.serial?.trim() || undefined,
        }),
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({}))

        if (response.status === 401) {
          setDiscoveryError('Sessão expirada. Faça login novamente antes de procurar a câmera.')
          throw new Error('Sessão expirada. Faça login novamente antes de procurar a câmera.')
        }

        const message = error.error || 'Camera não respondeu na rede local.'
        setDiscoveryError(
          'Não foi possível localizar a câmera. Verifique se ela está ligada, conectada na mesma rede e se o MAC/Serial informado está correto.'
        )
        throw new Error(message)
      }

      const result = await response.json()

      setFormData((prev) => ({
        ...prev,
        ip: result.ip,
        model: result.model || prev.model,
      }))

      setDiscoveryComplete(true)
      setDiscoveryError('')
      toast.success(`Camera encontrada em ${result.ip}!`)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to discover camera'
      toast.error(message)
    } finally {
      setDiscovering(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.ip) {
      toast.error('Por favor, descubra o IP da câmera primeiro ou informe manualmente')
      return
    }

    setLoading(true)

    try {
      const method = camera ? 'PUT' : 'POST'
      const url = camera ? `/api/cameras/${camera.id}` : '/api/cameras'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error(await response.text())
      }

      onSuccess()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save camera')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div className="form-group">
        <label className="label">Nome da Câmera *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="input-field"
          placeholder="Ex: Entrada Principal"
          required
        />
      </div>

      {/* Serial */}
      <div className="form-group">
        <label className="label">Serial Number *</label>
        <input
          type="text"
          name="serial"
          value={formData.serial}
          onChange={handleChange}
          className="input-field"
          placeholder="Ex: 0355000200889ae8fa61"
          required
        />
      </div>

      {/* MAC */}
      <div className="grid grid-cols-2 gap-4">
        <div className="form-group">
          <label className="label">MAC Address *</label>
          <input
            type="text"
            name="mac"
            value={formData.mac}
            onChange={handleChange}
            className="input-field"
            placeholder="Ex: 00:88:9A:E8:FA:61"
            required
          />
        </div>

        {/* IP with Discovery Button */}
        <div className="form-group">
          <label className="label">IP Address</label>
          <div className="flex gap-2">
            <input
              type="text"
              name="ip"
              value={formData.ip}
              onChange={handleChange}
              className="input-field flex-1"
              placeholder="Auto-preenchido pela descoberta"
              readOnly={discoveryComplete && !camera}
            />
            <button
              type="button"
              onClick={handleDiscoverIp}
              disabled={discovering || !canDiscoverIp}
              className="btn btn-secondary px-4 flex items-center gap-2 whitespace-nowrap"
            >
              {discovering ? (
                <>
                  <AiOutlineLoading3Quarters className="animate-spin" />
                  Procurando...
                </>
              ) : (
                <>
                  <MdSearch className="text-lg" />
                  Descobrir
                </>
              )}
            </button>
          </div>
          {formData.ip && discoveryComplete && (
            <p className="text-xs text-green-400 mt-1">Camera encontrada e autenticada</p>
          )}
          {discoveryError && (
            <p className="text-xs text-red-400 mt-1">{discoveryError}</p>
          )}
        </div>
      </div>

      {/* Sector */}
      <div className="form-group">
        <label className="label">Setor *</label>
        <input
          type="text"
          name="sector"
          value={formData.sector}
          onChange={handleChange}
          className="input-field"
          placeholder="Ex: Entrada, Saída, Estacionamento"
          required
        />
      </div>

      {/* Model and URL */}
      <div className="grid grid-cols-2 gap-4">
        <div className="form-group">
          <label className="label">Modelo</label>
          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            className="input-field"
            placeholder="Ex: HikvisionDS-2CD2043G0"
          />
        </div>

        <div className="form-group">
          <label className="label">URL</label>
          <input
            type="text"
            name="url"
            value={formData.url}
            onChange={handleChange}
            className="input-field"
            placeholder="Ex: rtsp://..."
          />
        </div>
      </div>

      {/* Observations */}
      <div className="form-group">
        <label className="label">Observações</label>
        <textarea
          name="obs"
          value={formData.obs}
          onChange={handleChange}
          className="input-field resize-none"
          placeholder="Notas adicionais"
          rows={3}
        />
      </div>

      {/* Motion Detection */}
      <div className="form-group flex items-center">
        <input
          type="checkbox"
          name="motion_detection_enabled"
          checked={formData.motion_detection_enabled}
          onChange={handleChange}
          className="w-4 h-4 rounded border-dark-600 bg-dark-700 cursor-pointer"
        />
        <label className="label ml-3 mb-0 cursor-pointer">
          Ativar detecção de movimento?
        </label>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 btn btn-primary flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <AiOutlineLoading3Quarters className="animate-spin" />
              Salvando...
            </>
          ) : (
            'Salvar Câmera'
          )}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 btn btn-secondary"
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}
