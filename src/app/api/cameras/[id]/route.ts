import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase'
import { Camera, UpdateCameraInput } from '@/types'

export async function PUT(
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

    const body = (await request.json()) as Partial<UpdateCameraInput>

    // Verify camera belongs to user
    const { data: camera } = await supabase
      .from('cameras')
      .select('id')
      .eq('id', params.id)
      .eq('user_id', user.id)
      .single()

    if (!camera) {
      return NextResponse.json({ error: 'Camera not found' }, { status: 404 })
    }

    const { data, error } = await supabase
      .from('cameras')
      .update({
        ...body,
        updated_at: new Date().toISOString(),
      })
      .eq('id', params.id)
      .select()

    if (error) throw error

    return NextResponse.json(data[0] as Camera)
  } catch (error) {
    console.error('Error updating camera:', error)
    return NextResponse.json({ error: 'Failed to update camera' }, { status: 500 })
  }
}

export async function DELETE(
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

    // Verify camera belongs to user
    const { data: camera } = await supabase
      .from('cameras')
      .select('id')
      .eq('id', params.id)
      .eq('user_id', user.id)
      .single()

    if (!camera) {
      return NextResponse.json({ error: 'Camera not found' }, { status: 404 })
    }

    const { error } = await supabase
      .from('cameras')
      .delete()
      .eq('id', params.id)

    if (error) throw error

    return NextResponse.json({ message: 'Camera deleted' })
  } catch (error) {
    console.error('Error deleting camera:', error)
    return NextResponse.json({ error: 'Failed to delete camera' }, { status: 500 })
  }
}
