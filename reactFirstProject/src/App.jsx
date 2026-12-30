import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { Route, Routes } from 'react-router-dom'
import Intro from './pages/Intro.jsx'
import Home from './pages/Home.jsx'
import Movies from './pages/Movies.jsx'
import TVSeries from './pages/TVSeries.jsx'
import Profile from './pages/Profile.jsx'
import NotFound from './pages/NotFound.jsx'
import { useEffect,useState } from 'react'
import MovieCard from './components/MovieCard.jsx'


const App = () => {


const [movies, setMovies] = useState([])


const API_Call = async () => {
  const token = import.meta.env.VITE_MOVIE_API;

  const response = await fetch(
    'https://api.themoviedb.org/3/movie/popular',
    {
      headers:{
        accept : 'application/json',
        Authorization : `Bearer ${token}`
      },
    }
  )

  const data = await response.json()
  console.log(data);
  
  setMovies(data.results ?? [])
}

useEffect(() =>{
  API_Call()
},[])









  return (
    <div className="relative min-h-screen w-full flex flex-col bg-black text-white">
      
      {/* Fixed Background Image + Dark Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src="https://i.pinimg.com/1200x/95/d3/c8/95d3c83c04c22759e781f3513b2b205e.jpg"
          alt="Movies and TV shows background"
          className="h-full w-full object-cover"
        />
        {/* Netflix-style dark vignette / tint */}
        <div className="absolute inset-0 bg-black/10 bg-linear-to-b from-black/50 via-black/40 to-black/70" />
      </div>

      {/* Foreground App Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex flex-1 flex-col">


          {movies.length > 0 && ( //home page
            <section className="grid p-10 gap-4 md:grid-cols-7">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}



            </section>
          )}
          <Routes>
            <Route path="/" element={<Intro />} />
            <Route path="/home" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/tvseries" element={<TVSeries />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>

    </div>
  )
}
















export default App
