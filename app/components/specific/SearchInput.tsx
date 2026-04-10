'use client'
import { Input } from '@/components/ui/input'
import React, { useState } from 'react'
import { Button } from '../ui/button'
import { Search } from "lucide-react";
import { useRouter } from 'next/navigation';
const SearchInput = () => {
  const [inputValue, setInputValue] = useState('');
  const router = useRouter()
  const handleInputChange = ()=>{
    if(inputValue.trim()){
      const encodeURI = encodeURIComponent(inputValue)
      router.push(`/books/${encodeURI}?search=true`)
    }
  }
  return (
    <div className='flex items-center justify-center gap-4 w-full'>
      <div className='relative w-full'>
        <Input placeholder='Search any book' className='shadow-md pl-12' value={inputValue} onChange={(e)=>setInputValue(e.target.value)}/>
        <div className='absolute top-[6px] left-2'>
          <Search className='text-neutral-400 text-sm'/>
        </div>
      </div>
      <Button className='flex items-center gap-1' onClick={handleInputChange}>
        <Search />
        Search
      </Button>
    </div>
  )
}

export default SearchInput