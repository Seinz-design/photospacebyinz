import { Link } from 'react-router'
import { CameraLogo, HomeIcon } from './Icons'

const Navbar = ({ variant = 'home' }) => (
  <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-10 sm:py-7">
    <Link to="/" aria-label="Beranda">
      <CameraLogo className="w-16 text-ink sm:w-24" />
    </Link>

    <nav>
      {variant === 'flow' ? (
        <Link
          to="/"
          aria-label="Kembali ke Beranda"
          className="inline-flex size-10 items-center justify-center rounded-full text-ink/80 transition hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:size-11"
        >
          <HomeIcon className="size-5" />
        </Link>
      ) : (
        <Link
          to="/"
          className="border-b-2 border-brand pb-1 text-sm font-medium text-ink sm:text-base"
        >
          Home
        </Link>
      )}
    </nav>
  </header>
)

export default Navbar