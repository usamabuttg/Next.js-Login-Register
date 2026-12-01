import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  const isPublicpath = path === '/login' || path === '/signup' 
  const token = request.cookies.get('token')?.value || ''

  // Agar user login hai aur public page (login/signup) par jana chahta hai
  if(isPublicpath && token) {
    return NextResponse.redirect(new URL('/', request.nextUrl))
  }
  
  // Agar user login NAHI hai aur protected page par jana chahta hai
  if(!isPublicpath && !token){
       return NextResponse.redirect(new URL('/login', request.nextUrl))
  }

  // Agar dono conditions fail hon, toh request ko aage jaane dein
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/',
    '/profile',
    '/login',
    '/signup',
  ],
} 