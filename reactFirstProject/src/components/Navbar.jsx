import {Link} from 'react-router-dom'
import {User} from 'lucide-react'

const Navbar = () => {
  return (
  <div>
    <div className='bg-transparent h-15 flex justify-between align-center text-white pt-6 pl-10' >
      <Link to='/' className='className= font-bold text-2xl'>PixelReel</Link>
      <div className='flex gap-10 pr-10 text-lg font-bold '>
      <Link to='/home'>Home</Link>
      <Link to='/movies'>Movies</Link>
      <Link to='/tvseries'>TV-Series</Link>
      <Link  className='flex' to='/profile'><User /> Profile</Link>
      </div>
    </div>
  </div>
  )
}

export default Navbar
