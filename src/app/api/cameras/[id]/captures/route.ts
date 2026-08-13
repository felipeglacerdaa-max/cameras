import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase'
import { CameraCapture } from '@/types'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    const { data, error, count } = await supabase
      .from('camera_captures')
      .select('*', { count: 'exact' })
      .eq('camera_id', params.id)
      .eq('user_id', user.id)
      .order('capture_time', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) throw error

    return NextResponse.json({
      data: data as CameraCapture[],
      count,
      limit,
      offset,
    })
  } catch (error) {
    console.error('Error fetching captures:', error)
    return NextResponse.json({ error: 'Failed to fetch captures' }, { status: 500 })
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createSupabaseServerClient()

    // Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const { data, error } = await supabase
      .from('camera_captures')
      .insert({
        camera_id: params.id,
        user_id: user.id,
        capture_time: new Date().toISOString(),
        motion_detected: body.motion_detected || false,
        image_path: body.image_path,
        thumbnail_path: body.thumbnail_path,
        file_size_bytes: body.file_size_bytes || 0,
        metadata: body.metadata || {},
      })
      .select()

    if (error) throw error

    return NextResponse.json(data[0] as CameraCapture, { status: 201 })
  } catch (error) {
    console.error('Error creating capture:', error)
    return NextResponse.json({ error: 'Failed to create capture' }, { status: 500 })
  }
}
