import { Link } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/components/ThemeProvider'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 border-b border-blue-100/60 bg-white backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white grid place-items-center font-bold">
            P
          </span>
          <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-slate-100">Pharmacare</span>
        </Link>
        <div className="hidden items-center gap-6 text-xl font-medium text-gray-700 dark:text-slate-200 md:flex">
          <a href="#home" className="hover:text-blue-600 dark:hover:text-emerald-400">Home</a>
          <a href="#about" className="hover:text-blue-600 dark:hover:text-emerald-400">About</a>
          <a href="#services" className="hover:text-blue-600 dark:hover:text-emerald-400">Service</a>
          <a href="#contact" className="hover:text-blue-600 dark:hover:text-emerald-400">Contact</a>
        </div>
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={toggleTheme}
            className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-500/40 dark:text-emerald-300 dark:hover:bg-emerald-500/10"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button asChild variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50 dark:border-blue-500/40 dark:text-blue-200 dark:hover:bg-blue-500/10">
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:from-blue-700 hover:to-emerald-700">
            <Link to="/register">Get Started</Link>
          </Button>
        </div>
      </nav>
    </header>
  )
}
