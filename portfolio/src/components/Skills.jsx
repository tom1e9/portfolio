// A simple list of skills. Keeping data separate from JSX makes it
// easy to add or remove a skill without touching the markup below.
const skills = [
  { name: 'HTML', level: 'Learning' },
  { name: 'CSS', level: 'Learning' },
  { name: 'JavaScript', level: 'Learning' },
  { name: 'React', level: 'Learning' },
  { name: 'React Props', level: 'Learning' },
  { name: 'React useState', level: 'Learning' },
  { name: 'CSS Flexbox', level: 'Learning' },
  { name: 'CSS Grid', level: 'Learning' },
  { name: 'Responsive Design', level: 'Learning' },
  { name: 'CSS Animations', level: 'Learning' },
  { name: 'Tailwind CSS', level: 'Learning' },
  { name: 'REST APIs', level: 'Learning' },
  { name: 'Git & GitHub', level: 'Learning' },
]

// SkillCard is a small, reusable component. It receives "name" and
// "level" as props from its parent (Skills) and just displays them.
function SkillCard({ name, level }) {
  return (
    <div className="card-bg border border-surface-light rounded-lg p-5 text-center hover:border-accent hover:-translate-y-1 transition-all duration-200">
      <p className="text-slate-950 dark:text-white font-semibold">{name}</p>
      <p className="text-sm text-accent mt-1">{level}</p>
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">Skills</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <SkillCard key={skill.name} name={skill.name} level={skill.level} />
        ))}
      </div>
    </section>
  )
}

export default Skills
