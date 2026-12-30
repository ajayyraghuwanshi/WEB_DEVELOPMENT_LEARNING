import { SearchX } from 'lucide-react'
import React from 'react'
 

const NoSearchResult = ({setSearch}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-5 text-center">

  <div className="w-20 h-20 rounded-full  flex items-center justify-center mb-5">
    <SearchX size={38} className="text-[#c8f400]" />
  </div>

  <h2 className="text-2xl font-bold text-[#c8f400]">
    No Results Found!
  </h2>

  <p className="text-gray-500 mt-2 max-w-md">
    We couldn't find any products matching your search.
    Try another keyword or category.
  </p>

  <button
  onClick={()=>{
    setSearch(null)

  }}
    className="mt-6 px-6 py-2 bg-[#c8f400] hover:[#c8f400]
    text-black rounded-lg transition"
  >
    Clear Filters
  </button>

</div>
  )
}

export default NoSearchResult