export interface Camera {
  id: string
  user_id: string
  name: string
  serial: string
  mac: string
  ip: string
  sector: string
  model: string
  url?: string
  status: 'online' | 'offline'
  obs?: string
  motion_detection_enabled: boolean
  created_at: string
  updated_at: string
}

export interface CameraCapture {
  id: string
  camera_id: string
  user_id: string
  capture_time: string
  motion_detected: boolean
  image_path: string
  thumbnail_path?: string
  file_size_bytes: number
  metadata?: {
    motion_level?: number
    sensitivity?: number
    [key: string]: any
  }
  created_at: string
}

export interface CameraStats {
  total: number
  online: number
  offline: number
  with_motion_detection: number
  recent_captures: number
}

export interface CreateCameraInput {
  name: string
  serial: string
  mac: string
  ip: string
  sector: string
  model: string
  url?: string
  obs?: string
  motion_detection_enabled: boolean
}

export interface UpdateCameraInput extends Partial<CreateCameraInput> {
  id: string
}

export interface FilterOptions {
  sector?: string
  status?: 'online' | 'offline'
  motion_detection?: boolean
  search?: string
}
