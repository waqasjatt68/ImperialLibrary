
import Link from 'next/link';
import React from 'react'

const page = () => {
    const bookCategories = [
        { title: "Science Fiction", value: "science_fiction" },
        { title: "Architecture", value: "architecture" },
        { title: "Poetry", value: "poetry" },
        { title: "Historical Fiction", value: "historical_fiction" },
        { title: "Fantasy", value: "fantasy" },
        { title: "Biography", value: "biography" },
        { title: "Self Help", value: "self_help" },
        { title: "Philosophy", value: "philosophy" },
        { title: "Young Adult", value: "young_adult" },
        { title: "politics", value: "politics" },
        { title: "Horror", value: "horror" },
        { title: "Adventure", value: "adventure" },
        { title: "Psychology", value: "psychology" },
        { title: "Politics and History", value: "politics_history" },
        { title: "Art", value: "art" },
        { title: "Business", value: "business" },
        { title: "Religion", value: "religion" },
        { title: "Cooking", value: "cooking" },
        { title: "Health & Fitness", value: "health_fitness" },
        { title: "Travel", value: "travel" }
    ];

    return (
        <div className='flex items-center justify-center h-full mx-auto w-full'>
            <div className='flex flex-wrap max-w-[50%] m-auto bg-neutral-800 rounded-md shadow-xl p-3'>
            {bookCategories.map((category) => (
                <Link className='w-1/2' href={`books/${category.value}`} key={category.value}>
                    <div className='p-1 text-sm text-center text-white hover:underline hover:text-amber-400 cursor-pointer transition-colors duration-200'>{category.title}</div>
                </Link>
            ))}
            </div>
        </div>
    )
}

export default page