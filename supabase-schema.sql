-- ============================================================================
-- Cameras Dashboard - Database Schema
-- Supabase PostgreSQL Schema with RLS (Row Level Security)
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- CAMERAS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS cameras (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Camera Information
  name VARCHAR(255) NOT NULL,
  serial VARCHAR(255) NOT NULL,
  mac VARCHAR(17) NOT NULL,
  ip INET NOT NULL,
  sector VARCHAR(100) NOT NULL,
  model VARCHAR(100),
  url TEXT,
  obs TEXT,
  
  -- Status
  status VARCHAR(20) NOT NULL DEFAULT 'online' CHECK (status IN ('online', 'offline')),
  
  -- Features
  motion_detection_enabled BOOLEAN DEFAULT false,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Constraints
  UNIQUE(user_id, serial),
  UNIQUE(user_id, mac),
  CONSTRAINT valid_ip CHECK (ip IS NOT NULL),
  CONSTRAINT valid_serial CHECK (serial ~ '^[a-zA-Z0-9]+$')
);

-- Create indexes for cameras
CREATE INDEX idx_cameras_user_id ON cameras(user_id);
CREATE INDEX idx_cameras_sector ON cameras(sector);
CREATE INDEX idx_cameras_status ON cameras(status);
CREATE INDEX idx_cameras_serial ON cameras(serial);
CREATE INDEX idx_cameras_mac ON cameras(mac);
CREATE INDEX idx_cameras_ip ON cameras(ip);
CREATE INDEX idx_cameras_created_at ON cameras(created_at DESC);

-- ============================================================================
-- CAMERA_CAPTURES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS camera_captures (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  camera_id UUID NOT NULL REFERENCES cameras(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Capture Information
  capture_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  motion_detected BOOLEAN DEFAULT false,
  
  -- Storage
  image_path VARCHAR(500) NOT NULL,
  thumbnail_path VARCHAR(500),
  file_size_bytes INTEGER DEFAULT 0,
  
  -- Metadata
  metadata JSONB,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Constraints
  CONSTRAINT valid_image_path CHECK (image_path ~ '^[a-zA-Z0-9/_.-]+$')
);

-- Create indexes for captures
CREATE INDEX idx_captures_camera_id ON camera_captures(camera_id);
CREATE INDEX idx_captures_user_id ON camera_captures(user_id);
CREATE INDEX idx_captures_capture_time ON camera_captures(capture_time DESC);
CREATE INDEX idx_captures_motion_detected ON camera_captures(motion_detected);
CREATE INDEX idx_captures_created_at ON camera_captures(created_at DESC);

-- ============================================================================
-- CAMERA_STATS VIEW
-- ============================================================================

CREATE OR REPLACE VIEW vw_camera_summary AS
SELECT 
  c.id,
  c.user_id,
  c.name,
  c.sector,
  c.status,
  COUNT(DISTINCT cc.id) as total_captures,
  COUNT(DISTINCT CASE WHEN cc.motion_detected = true THEN cc.id END) as motion_captures,
  MAX(cc.capture_time) as last_capture,
  SUM(COALESCE(cc.file_size_bytes, 0)) as total_storage_bytes,
  c.created_at,
  c.updated_at
FROM cameras c
LEFT JOIN camera_captures cc ON c.id = cc.camera_id
GROUP BY c.id, c.user_id, c.name, c.sector, c.status, c.created_at, c.updated_at;

-- ============================================================================
-- AUTOMATIC TIMESTAMP TRIGGERS
-- ============================================================================

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_cameras_updated_at
BEFORE UPDATE ON cameras
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS
ALTER TABLE cameras ENABLE ROW LEVEL SECURITY;
ALTER TABLE camera_captures ENABLE ROW LEVEL SECURITY;

-- CAMERAS TABLE POLICIES

-- Policy: Users can view their own cameras
CREATE POLICY cameras_select_own ON cameras
FOR SELECT USING (auth.uid() = user_id);

-- Policy: Users can insert their own cameras
CREATE POLICY cameras_insert_own ON cameras
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own cameras
CREATE POLICY cameras_update_own ON cameras
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Policy: Users can delete their own cameras
CREATE POLICY cameras_delete_own ON cameras
FOR DELETE USING (auth.uid() = user_id);

-- CAMERA_CAPTURES TABLE POLICIES

-- Policy: Users can view their own captures
CREATE POLICY captures_select_own ON camera_captures
FOR SELECT USING (auth.uid() = user_id);

-- Policy: Users can insert captures for their cameras
CREATE POLICY captures_insert_own ON camera_captures
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own captures
CREATE POLICY captures_update_own ON camera_captures
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Policy: Users can delete their own captures
CREATE POLICY captures_delete_own ON camera_captures
FOR DELETE USING (auth.uid() = user_id);

-- ============================================================================
-- STORAGE POLICIES
-- ============================================================================

-- Note: Run these commands in Supabase Storage settings or via SQL:
-- 
-- 1. Create bucket: camera-images
-- 2. Make bucket public
-- 3. Add policy for uploads:
--    CREATE POLICY "Users can upload images" ON storage.objects
--    FOR INSERT WITH CHECK (bucket_id = 'camera-images' AND (storage.foldername(name))[1] = auth.uid()::text);
-- 
-- 4. Add policy for downloads:
--    CREATE POLICY "Public download" ON storage.objects
--    FOR SELECT USING (bucket_id = 'camera-images');

-- ============================================================================
-- SAMPLE QUERIES (for testing)
-- ============================================================================

-- Get all cameras for current user (use within auth context)
-- SELECT * FROM cameras WHERE user_id = auth.uid() ORDER BY created_at DESC;

-- Get camera with statistics
-- SELECT * FROM vw_camera_summary WHERE user_id = auth.uid();

-- Get recent captures for a camera
-- SELECT * FROM camera_captures WHERE camera_id = '...' ORDER BY capture_time DESC LIMIT 50;

-- Get motion events
-- SELECT * FROM camera_captures WHERE user_id = auth.uid() AND motion_detected = true ORDER BY capture_time DESC;

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================
