import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase'
import { Camera, CreateCameraInput } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const supabase = createSupabaseServerClient()

    // Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const sector = searchParams.get('sector')
    const status = searchParams.get('status')
    const search = searchParams.get('search')

    let query = supabase
      .from('cameras')
      .select('*')
      .eq('user_id', user.id)

    if (sector) query = query.eq('sector', sector)
    if (status) query = query.eq('status', status)
    if (search) {
      query = query.or(`name.ilike.%${search}%,serial.ilike.%${search}%`)
    }

    const { data, error } = await query.order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json(data as Camera[])
  } catch (error) {
    console.error('Error fetching cameras:', error)
    return NextResponse.json({ error: 'Failed to fetch cameras' }, { status: 500 })
  }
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

    const body = (await request.json()) as CreateCameraInput

    // Validate required fields
    if (!body.name || !body.serial || !body.mac || !body.ip || !body.sector) {
      return NextResponse.json(
        { 
          error: 'Missing required fields: name, serial, mac, ip, and sector are required' 
        }, 
        { status: 400 }
      )
    }

    // Validate IP format
    if (!isValidIpAddress(body.ip)) {
      return NextResponse.json(
        { error: 'Invalid IP address format' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('cameras')
      .insert({
        ...body,
        user_id: user.id,
        status: 'online',
      })
      .select()

    if (error) throw error

    return NextResponse.json(data[0] as Camera, { status: 201 })
  } catch (error) {
    console.error('Error creating camera:', error)
    return NextResponse.json({ error: 'Failed to create camera' }, { status: 500 })
  }
}

function isValidIpAddress(ip: string): boolean {
  const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/
  if (!ipRegex.test(ip)) return false
  
  const parts = ip.split('.')
  return parts.every(part => {
    const num = parseInt(part, 10)
    return num >= 0 && num <= 255
  })
}
