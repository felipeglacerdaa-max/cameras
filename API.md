# 📡 API Reference - Cameras Dashboard

Complete API documentation for integrating with the Cameras Dashboard.

## 🔑 Authentication

All endpoints require authentication via Supabase Auth.

### Base URL
```
http://localhost:3000/api
```

### Headers Required
```
Content-Type: application/json
Authorization: Bearer <access_token>
```

The authorization token is automatically handled by the Supabase client.

---

## 📸 Cameras Endpoints

### GET /cameras
List all cameras for the authenticated user.

**Query Parameters:**
- `sector` (optional) - Filter by sector
- `status` (optional) - Filter by status (online/offline)
- `search` (optional) - Search by name or serial

**Example:**
```bash
GET /api/cameras?sector=Entrada&status=online&search=test
```

**Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "user_id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Entrada Principal",
    "serial": "0355000200889ae8fa61",
    "mac": "00:88:9A:E8:FA:61",
    "ip": "192.168.1.10",
    "sector": "Entrada",
    "model": "HikvisionDS-2CD2043G0",
    "url": "rtsp://192.168.1.10/stream",
    "status": "online",
    "obs": "Câmera frontal",
    "motion_detection_enabled": true,
    "created_at": "2024-08-13T10:30:00.000Z",
    "updated_at": "2024-08-13T10:30:00.000Z"
  }
]
```

---

### POST /cameras
Create a new camera.

**Request Body:**
```json
{
  "name": "Saída Fundos",
  "serial": "0355000200889ae8fa62",
  "mac": "00:88:9A:E8:FA:62",
  "ip": "192.168.1.11",
  "sector": "Saída",
  "model": "HikvisionDS-2CD2043G0",
  "url": "rtsp://192.168.1.11/stream",
  "obs": "Câmera dos fundos",
  "motion_detection_enabled": true
}
```

**Response (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440002",
  "user_id": "550e8400-e29b-41d4-a716-446655440001",
  "name": "Saída Fundos",
  "serial": "0355000200889ae8fa62",
  "mac": "00:88:9A:E8:FA:62",
  "ip": "192.168.1.11",
  "sector": "Saída",
  "model": "HikvisionDS-2CD2043G0",
  "url": "rtsp://192.168.1.11/stream",
  "status": "online",
  "obs": "Câmera dos fundos",
  "motion_detection_enabled": true,
  "created_at": "2024-08-13T10:35:00.000Z",
  "updated_at": "2024-08-13T10:35:00.000Z"
}
```

---

### PUT /cameras/:id
Update an existing camera.

**Request Body:**
```json
{
  "name": "Saída Fundos - Updated",
  "status": "offline"
}
```

**Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440002",
  "name": "Saída Fundos - Updated",
  "status": "offline",
  ...
}
```

---

### DELETE /cameras/:id
Delete a camera.

**Response:**
```json
{
  "message": "Camera deleted"
}
```

---

## 📷 Captures Endpoints

### GET /cameras/:cameraId/captures
List all captures for a specific camera.

**Query Parameters:**
- `limit` (optional, default: 20) - Number of captures per page
- `offset` (optional, default: 0) - Pagination offset

**Example:**
```bash
GET /api/cameras/550e8400-e29b-41d4-a716-446655440002/captures?limit=10&offset=0
```

**Response:**
```json
{
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440100",
      "camera_id": "550e8400-e29b-41d4-a716-446655440002",
      "user_id": "550e8400-e29b-41d4-a716-446655440001",
      "capture_time": "2024-08-13T14:22:15.000Z",
      "motion_detected": true,
      "image_path": "550e8400-e29b-41d4-a716-446655440001/550e8400-e29b-41d4-a716-446655440002/2024-08-13-142215.jpg",
      "thumbnail_path": "550e8400-e29b-41d4-a716-446655440001/550e8400-e29b-41d4-a716-446655440002/2024-08-13-142215-thumb.jpg",
      "file_size_bytes": 245678,
      "metadata": {
        "motion_level": 45,
        "sensitivity": 20
      },
      "created_at": "2024-08-13T14:22:15.000Z"
    }
  ],
  "count": 127,
  "limit": 10,
  "offset": 0
}
```

---

### POST /cameras/:cameraId/captures
Create a new capture record (after uploading image to storage).

**Request Body:**
```json
{
  "motion_detected": true,
  "image_path": "550e8400-e29b-41d4-a716-446655440001/550e8400-e29b-41d4-a716-446655440002/2024-08-13-142215.jpg",
  "thumbnail_path": "550e8400-e29b-41d4-a716-446655440001/550e8400-e29b-41d4-a716-446655440002/2024-08-13-142215-thumb.jpg",
  "file_size_bytes": 245678,
  "metadata": {
    "motion_level": 45,
    "sensitivity": 20
  }
}
```

**Response (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440100",
  "camera_id": "550e8400-e29b-41d4-a716-446655440002",
  "user_id": "550e8400-e29b-41d4-a716-446655440001",
  "capture_time": "2024-08-13T14:22:15.000Z",
  "motion_detected": true,
  "image_path": "...",
  "thumbnail_path": "...",
  "file_size_bytes": 245678,
  "metadata": { ... },
  "created_at": "2024-08-13T14:22:15.000Z"
}
```

---

## 🔐 Authentication Endpoints

### POST /auth/signin
Login with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "email": "user@example.com",
    "user_metadata": {}
  },
  "session": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "bearer",
    "expires_in": 3600
  }
}
```

---

## 📊 Data Types

### Camera
```typescript
interface Camera {
  id: string                    // UUID
  user_id: string               // UUID (FK to auth.users)
  name: string                  // Camera name
  serial: string                // Unique serial number
  mac: string                   // MAC address
  ip: string                    // IP address
  sector: string                // Sector/location
  model?: string                // Camera model
  url?: string                  // RTSP/HTTP URL
  status: 'online' | 'offline'  // Current status
  obs?: string                  // Observations
  motion_detection_enabled: boolean
  created_at: string            // ISO 8601 timestamp
  updated_at: string            // ISO 8601 timestamp
}
```

### CameraCapture
```typescript
interface CameraCapture {
  id: string                    // UUID
  camera_id: string             // FK to cameras
  user_id: string               // FK to auth.users
  capture_time: string          // ISO 8601 timestamp
  motion_detected: boolean      // Motion flag
  image_path: string            // Storage path
  thumbnail_path?: string       // Thumbnail path
  file_size_bytes: number       // File size
  metadata?: Record<string, any> // JSON metadata
  created_at: string            // ISO 8601 timestamp
}
```

---

## 🛠️ Code Examples

### JavaScript/TypeScript (Fetch API)

**Get all cameras:**
```typescript
const response = await fetch('/api/cameras', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
  },
})

const cameras = await response.json()
console.log(cameras)
```

**Create a camera:**
```typescript
const response = await fetch('/api/cameras', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'New Camera',
    serial: 'ABC123',
    mac: '00:11:22:33:44:55',
    ip: '192.168.1.100',
    sector: 'Test',
    motion_detection_enabled: true,
  }),
})

const newCamera = await response.json()
console.log(newCamera)
```

**Update a camera:**
```typescript
const cameraId = '550e8400-e29b-41d4-a716-446655440002'

const response = await fetch(`/api/cameras/${cameraId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Updated Name',
    status: 'offline',
  }),
})

const updated = await response.json()
console.log(updated)
```

### Python (Requests)

```python
import requests

BASE_URL = "http://localhost:3000/api"

# Get cameras
response = requests.get(f"{BASE_URL}/cameras")
cameras = response.json()

# Create camera
camera_data = {
    "name": "New Camera",
    "serial": "ABC123",
    "mac": "00:11:22:33:44:55",
    "ip": "192.168.1.100",
    "sector": "Test"
}

response = requests.post(f"{BASE_URL}/cameras", json=camera_data)
print(response.json())
```

---

## ❌ Error Handling

### Common Error Responses

**401 Unauthorized**
```json
{
  "error": "Unauthorized"
}
```
Causes: Invalid/missing auth token, expired session

**404 Not Found**
```json
{
  "error": "Camera not found"
}
```
Causes: Camera ID doesn't exist or belongs to another user

**400 Bad Request**
```json
{
  "error": "Missing required fields"
}
```
Causes: Invalid request body, missing required fields

**500 Internal Server Error**
```json
{
  "error": "Failed to perform operation"
}
```
Causes: Database error, server issue

---

## 🚀 Rate Limiting

Currently no rate limiting. Future versions may implement:
- 100 requests per minute per user
- 1000 requests per hour per user

---

## 📝 Notes

- All timestamps are in ISO 8601 format (UTC)
- All IDs are UUIDs (v4)
- RLS policies ensure users only see their own data
- Images are stored in Supabase Storage
- Metadata field is flexible JSON

---

## 📞 Support

For API issues:
1. Check console (F12) for detailed errors
2. Verify authentication token is valid
3. Check RLS policies in Supabase Dashboard
4. Review server logs

---

**Last Updated:** August 13, 2024
**Version:** 2.0.0
