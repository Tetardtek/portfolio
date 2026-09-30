import { NextResponse } from 'next/server'
import { lireRecit } from '@/lib/recit'

// PTF-16 — le récit du brain pour la page /brain, lu chez brain-story.
export async function GET() {
  const recit = await lireRecit()
  if (!recit) return NextResponse.json({ error: 'Récit indisponible' }, { status: 502 })
  return NextResponse.json(recit)
}
