'use client';
import { Button } from "@/app/components/ui/button";
import { fetchBookBySubject, fetchBooksByQuery } from "@/services/booksApi";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { use, useState } from "react";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import { useSearchParams } from "next/navigation";

export default function Page({ params }: { params: Promise<{ slug: string, search: string }> }) {
    const [page, setPage] = useState(1);
    const { slug } = use(params);
    const searchParams = useSearchParams();
    const search = searchParams.get('search')
    const { data: booksData, isLoading } = useQuery({
        queryKey: [search === "true" ? 'getBooksBySearch' : 'getBooksByCategory', slug, page],
        queryFn: () =>
            search === "true"
                ? fetchBooksByQuery(decodeURIComponent(slug), page)
                : fetchBookBySubject(slug, page)
    })
    if (isLoading) return <div>Loading...</div>
    console.log(booksData)
    return (
        <div className="flex flex-col bg-neutral-100 m-10 p-4 rounded-md shadow-xl gap-4 overflow-y-auto">
            <h1 className="text-center text-2xl">Results for: <span className="uppercase font-bold">{slug.replace('%20',' ')}</span></h1>
            <div className="flex flex-wrap">
                {booksData?.data?.map((bookItem: any) => (
                    <div className="w-1/2 flex justify-between items-center border border-neutral-400 p-2 hover:shadow-md hover:bg-neutral-200 transition-all duration-200 cursor-pointer">
                        <div className="flex justify-start items-start gap-2 w-full">
                            <div>
                                {bookItem?.cover_i || bookItem?.cover_id ? <div
                                    className="w-32 h-48 bg-cover bg-center overflow-hidden"
                                    style={{
                                        backgroundImage: `url(https://covers.openlibrary.org/b/id/${bookItem?.cover_id || bookItem?.cover_i}-L.jpg)`,
                                    }}
                                ></div>:
                                <div
                                    className="w-32 h-48 bg-cover bg-center overflow-hidden"
                                    style={{
                                        backgroundImage: `url(https://picsum.photos/400/300?grayscale&blur=2)`,
                                    }}
                                ></div>
                                }
                            </div>
                            <div className="flex flex-col gap-2 text-sm w-[60%]">
                                <h2 className="text-lg font-bold">{bookItem?.title}</h2>
                                <div className="flex flex-wrap items-center">
                                    <span className="mr-2">Authors: </span>
                                    {bookItem?.authors ? bookItem?.authors?.map((author: any) => (
                                        <span className="font-semibold underline">{author?.name}</span>
                                    )) : 
                                    bookItem?.author_name?.map((author: any) => (
                                        <span className="font-semibold underline">{author}</span>
                                    ))
                                    }
                                </div>
                                {bookItem?.subject && <div className="flex flex-wrap">
                                    <span className="mr-2">Tags: </span>
                                    {bookItem?.subject?.slice(0, 5).map((tag: any) => (
                                        <span className="font-medium">{tag}</span>
                                    ))}
                                </div>}
                                
                                <Link href={`https://openlibrary.org/${bookItem?.key.substring(1, bookItem?.key?.length)}/${bookItem?.title}`}>
                                    <Button>Downlad options</Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="self-end">
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious onClick={() => setPage((prev) => Math.max(prev - 1, 1))} />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationNext onClick={() => setPage((prev) =>
                                prev < Math.ceil(booksData?.total / 10) ? prev + 1 : prev
                            )} />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
        </div>
    )
}