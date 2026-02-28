
import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function GET() {
  const posts = await prisma.blogPost.findMany()
  return NextResponse.json(posts)
}

export async function POST(req: Request) {
  const data = await req.json()
  const post = await prisma.blogPost.create({ data })
  return NextResponse.json(post)
}
