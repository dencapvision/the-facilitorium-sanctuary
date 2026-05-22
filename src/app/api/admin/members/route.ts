import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/utils/supabase/admin'

export const dynamic = 'force-dynamic'

async function verifyAdmin(req: NextRequest) {
  const authHeader = req.headers.get('x-user-id')
  if (!authHeader) return null
  const supabase = createAdminClient()
  const { data } = await supabase.from('users').select('role').eq('id', authHeader).maybeSingle()
  return data?.role === 'admin' ? authHeader : null
}

export async function GET(req: NextRequest) {
  const userId = await verifyAdmin(req)
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createAdminClient()
  const { searchParams } = new URL(req.url)
  const search = searchParams.get('search') ?? ''
  const page = parseInt(searchParams.get('page') ?? '1')
  const limit = 20
  const offset = (page - 1) * limit

  let query = supabase
    .from('users')
    .select(`id, name, email, role, line_user_id, created_at,
      subscriptions (id, status, expiry_date, start_date, stripe_subscription_id)
    `, { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (search) {
    query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`)
  }

  const { data, count, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ members: data, total: count })
}
