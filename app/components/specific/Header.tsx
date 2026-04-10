
import Image from 'next/image'
import React from 'react'
import { Button } from '../ui/button'
import Link from 'next/link'

const Header = () => {
  return (
    <div className='flex justify-between items-center bg-amber-500 p-2 sticky top-0'>
      <div className='flex items-center gap-1'>
        <Image src={'/imperial-library.png'} alt='imperial library' width={60} height={60}/>
        <h1 className='text-2xl font-bold'>Imperial Library</h1>
      </div>
      <Link href="/book-categories">
      <Button>Browse Categories</Button>
      </Link>
    </div>
  )
}

export default Header