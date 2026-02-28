
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import { createToken } from '@/lib/auth'

const prisma = new PrismaClient()

export async function POST(req: Request) {
  const { email, password } = await req.json()

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

  const token = await createToken({ id: user.id, role: user.role })

  const res = NextResponse.json({ success: true })
  res.cookies.set('auth', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/'
  })

  return res
}
