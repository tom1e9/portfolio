import { useState, useEffect } from 'react'

// List of links shown in the nav bar. Kept as data so the JSX below
// stays simple - we just map() over this array.
const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'React Skills', href: '#react-skills' },
  { name: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = savedTheme ? savedTheme === 'dark' : prefersDark
    setIsDark(initial)
    document.documentElement.classList.toggle('dark', initial)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <nav className="fixed top-0 left-0 w-full bg-primary/95 dark:bg-slate-100/95 backdrop-blur-sm border-b border-surface-light dark:border-slate-200 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#home" className="text-xl font-bold text-white dark:text-slate-950">
          Thomas<span className="text-accent">.dev</span>
        </a>

        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-slate-300 dark:text-slate-700 hover:text-accent transition-colors duration-200"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            className="rounded-full bg-surface px-3 py-2 text-sm font-medium text-slate-100 hover:bg-accent transition-colors duration-200 dark:bg-slate-800 dark:text-slate-100"
            aria-label="Toggle light and dark mode"
          >
            {isDark ? 'Light' : 'Dark'}
          </button>

          <button
            className="md:hidden text-slate-200 dark:text-slate-950 text-2xl leading-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 px-6 pb-6 bg-slate-900 border-t border-slate-800 dark:bg-slate-100 dark:border-slate-200">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-slate-300 dark:text-slate-900 hover:text-accent transition-colors duration-200"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar
