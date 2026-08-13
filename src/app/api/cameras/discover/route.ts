import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase'
import { execSync } from 'child_process'

interface DiscoveryRequest {
  mac?: string
  serial?: string
}

interface DiscoveryResult {
  ip: string
  mac: string
  authenticated: boolean
  model?: string
}

export function isDiscoveryInputProvided(mac?: string, serial?: string): boolean {
  return !!(mac?.trim() || serial?.trim())
}

export function isCameraResponseStatus(status: number): boolean {
  return status >= 200 && status < 400
}

// Common camera ports to probe 
const CAMERA_PORTS = [80, 443, 554, 8000, 8080]
const DISCOVERY_TIMEOUT_MS = 10000
const DISCOVERY_REQUEST_TIMEOUT_MS = 1000

// Get local network IP range (assumes 192.168.x.x)
function getNetworkRange(): string[] {
  try {
    const output = execSync('ipconfig', { encoding: 'utf-8' })
    const lines = output.split('\n')
    
    let gatewayIp = '192.168.1'
    
    for (const line of lines) {
      if (line.includes('Gateway') || line.includes('Default Gateway')) {
        const match = line.match(/(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})/)
        if (match) {
          const parts = match[1].split('.')
          gatewayIp = `${parts[0]}.${parts[1]}.${parts[2]}`
        }
      }
    }
    
    // Generate IP range for subnet
    const ips = []
    for (let i = 1; i < 255; i++) {
      ips.push(`${gatewayIp}.${i}`)
    }
    return ips
  } catch {
    // Fallback to common ranges
    return generateIpRange('192.168.1')
  }
}

function generateIpRange(subnet: string): string[] {
  const ips = []
  for (let i = 1; i < 255; i++) {
    ips.push(`${subnet}.${i}`)
  }
  return ips
}

// ARP lookup to find IP by MAC address
function findIpByMac(mac: string): string | null {
  try {
    // Windows ARP cache lookup
    const arpOutput = execSync('arp -a', { encoding: 'utf-8' })
    const lines = arpOutput.split('\n')
    
    const normalizedMac = mac.toLowerCase().replace(/:/g, '-')
    
    for (const line of lines) {
      if (line.toLowerCase().includes(normalizedMac)) {
        const match = line.match(/(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})/)
        if (match) {
          return match[1]
        }
      }
    }
  } catch {
    console.error('ARP lookup failed')
  }
  
  return null
}

// Probe camera at given IP
async function probeCameraAt(ip: string, expectedSerial?: string): Promise<{ success: boolean; model?: string; serial?: string; mac?: string }> {
  const startedAt = Date.now()

  for (const port of CAMERA_PORTS) {
    if (Date.now() - startedAt > DISCOVERY_TIMEOUT_MS) {
      break
    }

    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), DISCOVERY_REQUEST_TIMEOUT_MS)

      const response = await fetch(`http://${ip}:${port}/`, {
        method: 'GET',
        signal: controller.signal,
      }).catch(() => null)

      clearTimeout(timeoutId)

      if (response && isCameraResponseStatus(response.status)) {
        try {
          const endpoints = [
            `/api/System/info`,
            `/api/system/info`,
            `/api/device/info`,
            `/api/info`,
          ]

          for (const endpoint of endpoints) {
            if (Date.now() - startedAt > DISCOVERY_TIMEOUT_MS) {
              break
            }

            try {
              const configController = new AbortController()
              const configTimeoutId = setTimeout(() => configController.abort(), DISCOVERY_REQUEST_TIMEOUT_MS)
              const configResponse = await fetch(`http://${ip}:${port}${endpoint}`, {
                signal: configController.signal,
              }).catch(() => null)
              clearTimeout(configTimeoutId)

              if (configResponse && isCameraResponseStatus(configResponse.status)) {
                const data = await configResponse.json().catch(() => null)

                if (data && typeof data === 'object') {
                  const serialValue = data.serial || data.serialNumber || data.deviceSerial || data.SerialNumber
                  const macValue = data.mac || data.macAddress || data.MacAddress
                  const normalizedExpectedSerial = expectedSerial?.trim().toLowerCase()
                  const normalizedSerial = typeof serialValue === 'string' ? serialValue.trim().toLowerCase() : ''

                  if (expectedSerial && normalizedExpectedSerial) {
                    if (!normalizedSerial) {
                      continue
                    }

                    if (normalizedSerial !== normalizedExpectedSerial) {
                      continue
                    }
                  }

                  return {
                    success: true,
                    model: data.model || data.deviceModel || data.modelName || undefined,
                    serial: typeof serialValue === 'string' ? serialValue : undefined,
                    mac: typeof macValue === 'string' ? macValue : undefined,
                  }
                }
              }
            } catch {
              // Keep probing other endpoints
            }
          }
        } catch {}

        if (!expectedSerial) {
          return { success: true }
        }
      }
    } catch {
      // Continue to next port
    }
  }

  return { success: false }
}

// Main discovery logic
async function discoverCamera(mac?: string, serial?: string): Promise<DiscoveryResult | null> {
  const normalizedMac = mac?.trim()
  const normalizedSerial = serial?.trim()

  if (normalizedMac) {
    const foundIp = findIpByMac(normalizedMac)
    if (foundIp) {
      const probe = await probeCameraAt(foundIp, normalizedSerial)
      if (probe.success) {
        return {
          ip: foundIp,
          mac: normalizedMac,
          authenticated: true,
          model: probe.model,
        }
      }
    }
  }

  const networkIps = getNetworkRange()
  const startTime = Date.now()

  if (normalizedSerial) {
    for (const ip of networkIps) {
      if (Date.now() - startTime > DISCOVERY_TIMEOUT_MS) {
        break
      }

      const probe = await probeCameraAt(ip, normalizedSerial)
      if (probe.success) {
        return {
          ip,
          mac: normalizedMac || probe.mac || 'unknown',
          authenticated: true,
          model: probe.model,
        }
      }
    }
  }

  for (const ip of networkIps) {
    if (Date.now() - startTime > DISCOVERY_TIMEOUT_MS) {
      break
    }

    const probe = await probeCameraAt(ip)
    if (probe.success) {
      return {
        ip,
        mac: normalizedMac || probe.mac || 'unknown',
        authenticated: true,
        model: probe.model,
      }
    }
  }

  return null
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createSupabaseServerClient()

    // Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = (await request.json()) as DiscoveryRequest

    if (!isDiscoveryInputProvided(body.mac, body.serial)) {
      return NextResponse.json(
        { error: 'Either MAC or Serial Number is required' },
        { status: 400 }
      )
    }

    // Attempt discovery
    const result = await discoverCamera(body.mac, body.serial)

    if (!result) {
      return NextResponse.json(
        { error: 'Camera not found on network. Ensure it is powered on and connected.' },
        { status: 404 }
      )
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('Discovery error:', error)
    return NextResponse.json(
      { error: 'Discovery failed. Please try again.' },
      { status: 500 }
    )
  }
}
