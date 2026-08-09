import ApiProject from './ApiProject.jsx'

// Short explanations of the core React concepts used throughout this site.
const reactConcepts = [
  {
    title: 'Components',
    description:
      'I build reusable, self-contained pieces of UI using functional components - like Navbar, SkillCard, and ProjectCard used on this page.',
  },
  {
    title: 'Props',
    description:
      'I pass data from a parent component down to a child component using props, for example how Skills and Projects pass data into their cards.',
  },
  {
    title: 'useState',
    description:
      'I use the useState hook to manage interactive state, such as the mobile menu toggle in the Navbar and the values in the Contact form.',
  },
  {
    title: 'API Consumption',
    description:
      "I use fetch() inside useEffect to load data from public REST APIs, and handle loading and error states so the UI stays clear while data is on its way.",
  },
]

function ReactSkills() {
  return (
    <section id="react-skills" className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-white mb-4 text-center">React Skills</h2>
      <p className="text-slate-300 text-center max-w-2xl mx-auto mb-12">
        A closer look at the React ideas I’m using here, like components, props, and state.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
        {reactConcepts.map((concept) => (
          <div
            key={concept.title}
            className="card-bg border border-surface-light rounded-xl p-6 hover:border-accent transition-colors duration-200"
          >
            <h3 className="text-lg font-semibold text-accent mb-2">{concept.title}</h3>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{concept.description}</p>
          </div>
        ))}
      </div>

      {/* Live working example of REST API consumption */}
      <ApiProject />
    </section>
  )
}

export default ReactSkills
