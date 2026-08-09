function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-16"
    >
      <p className="text-accent font-medium mb-4 animate-fade-in-up">Hi, my name is</p>

      <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up">
        Thomas Birhanu
      </h1>

      <h2 className="text-2xl md:text-3xl text-slate-300 mb-6 animate-fade-in-up">
        Front-End Developer in training
      </h2>

      <p className="max-w-xl text-slate-300 mb-10 animate-fade-in-up">
        I’m Thomas, and I enjoy turning simple ideas into easy-to-use websites with React, CSS,
        and a touch of personality. This portfolio is where I share what I’m learning and the
        projects I build while growing as a developer.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up">
        <a
          href="#projects"
          className="px-6 py-3 rounded-lg bg-accent text-slate-900 font-semibold hover:bg-accent-dark hover:scale-105 transition-transform duration-200"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 rounded-lg border border-accent text-accent font-semibold hover:bg-accent hover:text-slate-900 transition-colors duration-200"
        >
          Contact Me
        </a>
      </div>
    </section>
  )
}

export default Hero
