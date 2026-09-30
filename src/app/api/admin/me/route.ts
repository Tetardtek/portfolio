import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getUserProfile, guard } from '@/lib/auth'

// Route « admin » : réservée à l'owner, comme les autres (PTF-8). Sans guard(),
// n'importe quel compte SuperOAuth y lisait son propre profil.
export async function GET() {
  const denied = await guard()
  if (denied) return denied

  const cookieStore = await cookies()
  const token = cookieStore.get('admin_token')?.value
  if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })

  const user = await getUserProfile(token)
  if (!user) return NextResponse.json({ error: 'Invalid token' }, { status: 401 })

  return NextResponse.json({ nickname: user.nickname, email: user.email })
}
