function Footer() {
  return (
    <footer className="border-t border-surface-light py-10 px-6 text-center">
      <p className="text-white font-semibold mb-3">Thomas Birhanu</p>

      <div className="flex justify-center gap-6 mb-4">
        <a
          href="https://github.com/tom1e9"
          target="_blank"
          rel="noreferrer"
          className="text-slate-400 hover:text-accent transition-colors duration-200"
        >
          GitHub
        </a>
        <a href="#contact" className="text-slate-400 hover:text-accent transition-colors duration-200">
          Contact
        </a>
      </div>

      <p className="text-slate-500 text-sm">
        © {new Date().getFullYear()} Thomas Birhanu. Built with React &amp; Tailwind CSS.
      </p>
    </footer>
  )
}

export default Footer
