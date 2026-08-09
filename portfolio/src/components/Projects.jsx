// Project data. Replace these placeholders with your real project links
// as you add live demos and finished work.
const projects = [
  {
    title: 'Personal Portfolio Website',
    description:
      'A clean and responsive React portfolio that highlights my skills, projects, and what I’m currently learning.',
    tech: ['React', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/tom1e9',
    demo: '#',
  },
  {
    title: 'To-Do List App',
    description:
      'A small React app for tracking tasks, practicing state management, and building an interface that feels smooth and easy to use.',
    tech: ['React', 'useState', 'CSS'],
    github: 'https://github.com/tom1e9',
    demo: '#',
  },
  {
    title: 'Weather Lookup App',
    description:
      'A simple weather search tool that fetches real data from an API and shows how I build interactive, data-driven interfaces.',
    tech: ['JavaScript', 'REST API', 'Fetch'],
    github: 'https://github.com/tom1e9',
    demo: '#',
  },
]

// ProjectCard is reusable - it receives all the project details as props
// and renders one card. Notice the {...project} spread used below in
// Projects(), which passes every field of a project object as a prop.
function ProjectCard({ title, description, tech, github, demo }) {
  return (
    <div className="card-bg border border-surface-light rounded-xl p-6 flex flex-col hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-200">
      <h3 className="text-xl font-semibold text-slate-950 dark:text-white mb-2">{title}</h3>
      <p className="text-slate-700 dark:text-slate-300 mb-4 flex-1">{description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tech.map((item) => (
          <span key={item} className="text-xs bg-primary text-accent px-3 py-1 rounded-full">
            {item}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="flex-1 text-center px-4 py-2 rounded-lg border border-slate-600 text-slate-200 hover:border-accent hover:text-accent transition-colors duration-200"
        >
          GitHub
        </a>
        <a
          href={demo}
          target="_blank"
          rel="noreferrer"
          className="flex-1 text-center px-4 py-2 rounded-lg bg-accent text-slate-900 font-medium hover:bg-accent-dark transition-colors duration-200"
        >
          Live Demo
        </a>
      </div>
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">Projects</h2>

      {/* Flexbox/Grid: one column on mobile, three columns on md+ screens */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
