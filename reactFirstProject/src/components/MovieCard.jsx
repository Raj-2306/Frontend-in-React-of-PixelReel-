import React from 'react'
import {Star} from 'lucide-react'

const MovieCard = ({ movie }) => (
  <div className="w-full flex flex-col justify-center items-center cursor-pointer ">
    {movie?.poster_path ? (
      <div className="h-90 w-50 rounded-2xl bg-gray-700 p-5 ">
      <img className='h-55 w-50 flex object-cover  rounded-2xl justify-center items-center'
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title ?? 'Movie poster'}
      />
    <h3 className="text-white w-45 pt-1 font-bold">{movie?.title}</h3>
    <div className='flex justify-between w-78 mt-5'>
    <h4 className='text-yellow-300  flex items-center'><Star size={22} strokeWidth={2} /> {movie?.vote_average}</h4>
    <h4 className='text-yellow-300 w-45 '>{movie?.release_date?.slice(0,4)}</h4>
    </div>
    </div>

    
    ) : (
      <div className="flex items-center justify-center rounded-lg bg-gray-800">
        No poster available
      </div>
    )}
    
  </div>
)

export default MovieCard


