import React from 'react'
import MovieCard from '../components/MovieCard.jsx'


const Home = ({movies}) => {

  {movies.map((movie) => (
  <MovieCard key={movie.id} movie={movie} />
))}

  return (
    <div className='pl-3 pt-2 flex flex-col'>
      <div className=''>
      <h2 className='font-semibold text-lg ml-9 '>Latest</h2> {/*latest*/} 
      <MovieCard />
      </div>

    <div>
      <h2 className='font-semibold text-lg ml-9 ' >Top Rated</h2> {/*by ratings */}
      <MovieCard />
    </div>

    <div>
      <h2 className='font-semibold text-lg ml-9 ' >Suggestions</h2> {/*randoms*/}
      <MovieCard />
    </div>

    </div>
  )
}

export default Home
