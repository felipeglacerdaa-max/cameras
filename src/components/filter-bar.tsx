'use client'

import { FilterOptions } from '@/types'
import { useState } from 'react'
import { AiOutlineSearch } from 'react-icons/ai'

interface FilterBarProps {
  sectors: string[]
  filters: FilterOptions
  onFilterChange: (filters: FilterOptions) => void
}

export default function FilterBar({ sectors, filters, onFilterChange }: FilterBarProps) {
  const handleSearchChange = (search: string) => {
    onFilterChange({ ...filters, search })
  }

  const handleSectorChange = (sector: string) => {
    onFilterChange({ ...filters, sector: sector || undefined })
  }

  const handleStatusChange = (status: string) => {
    onFilterChange({ ...filters, status: (status as 'online' | 'offline') || undefined })
  }

  return (
    <div className="card mt-8">
      <h3 className="text-lg font-bold mb-4">Filtros</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div className="relative">
          <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome ou serial..."
            value={filters.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Sector */}
        <select
          value={filters.sector || ''}
          onChange={(e) => handleSectorChange(e.target.value)}
          className="input-field"
        >
          <option value="">Todos os setores</option>
          {sectors.map((sector) => (
            <option key={sector} value={sector}>
              {sector}
            </option>
          ))}
        </select>

        {/* Status */}
        <select
          value={filters.status || ''}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="input-field"
        >
          <option value="">Todos os status</option>
          <option value="online">Online</option>
          <option value="offline">Offline</option>
        </select>

        {/* Clear Filters */}
        <button
          onClick={() => onFilterChange({})}
          className="btn btn-secondary"
        >
          Limpar Filtros
        </button>
      </div>
    </div>
  )
}
