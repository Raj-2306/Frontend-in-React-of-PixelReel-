import {Link} from 'react-router-dom'


const Intro = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
      <h1 className="text-7xl font-extrabold">PixelReel</h1>
      <Link
        className="rounded-3xl bg-red-600 px-8 py-4 text-3xl font-medium text-white"
        to="/home">
        Go to Site!!
      </Link>
    </div>
  )
}

export default Intro
