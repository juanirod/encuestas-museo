import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Button } from '../ui/button'
import { ListTodoIcon } from 'lucide-react'

const Header = () => {
  return (
    <header className='w-full bg-white py-4 border-b-4 border-b-gray shadow-lg z-40 flex items-center justify-between px-4'>
      <Image src='/logo.png' alt='Survix Logo' width={150} height={150} />
      <nav>
        <ul className='flex space-x-4'>
          <Button asChild variant='ghost'>
            <Link href='/'>Inicio</Link>
          </Button>
          <Button asChild className='bg-blue-600 rounded-full'>
            <Link href='/survey' className='items-center flex gap-2'><ListTodoIcon /> Realizar Encuesta</Link>
          </Button>
        </ul>
      </nav>
    </header>
  )
}

export default Header
