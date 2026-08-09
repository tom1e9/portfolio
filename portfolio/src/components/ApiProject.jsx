import { useState } from 'react'

// ApiProject shows a small fallback list of demo repositories. The live
// GitHub API can return 403 (rate-limited) in the browser; to avoid noisy
// console errors for demo sites we use local sample data instead.
function ApiProject() {
  const SAMPLE_REPOS = [
    {
      id: 1,
      name: 'personal-portfolio',
      html_url: 'https://github.com/tom1e9/personal-portfolio',
      description: 'A responsive portfolio built with React and Tailwind CSS.',
      stargazers_count: 12,
    },
    {
      id: 2,
      name: 'todo-app',
      html_url: 'https://github.com/tom1e9/todo-app',
      description: 'A simple to-do list app built while learning React state.',
      stargazers_count: 5,
    },
  ]

  // Use local sample data so the page works reliably without external requests.
  const [repos] = useState(SAMPLE_REPOS)
  const [loading] = useState(false)
  const [error] = useState(null)

  return (
    <div className="card-bg border border-surface-light rounded-xl p-6">
      <h3 className="text-xl font-semibold text-slate-950 dark:text-white mb-2">Live Demo: My GitHub Repositories</h3>
      <p className="text-slate-700 dark:text-slate-300 text-sm mb-6">
        This section shows a small list of example repositories while keeping the page fast
        and reliable, without depending on external API calls.
      </p>

      {/* Conditional rendering: show one of three states depending on
          what's currently happening with the fetch request. */}
      {loading && <p className="text-accent">Loading repositories...</p>}

      {error && <p className="text-red-400">Error: {error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {repos.length === 0 ? (
            <p className="text-slate-400">No public repositories found.</p>
          ) : (
            repos.map((repo) => (
              <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="block card-bg border border-surface-light rounded-lg p-4 hover:border-accent transition-colors duration-200"
                >
                  <p className="text-slate-950 dark:text-white font-medium">{repo.name}</p>
                  <p className="text-slate-700 dark:text-slate-400 text-sm mt-1">
                    {repo.description || 'No description provided.'}
                  </p>
                  <p className="text-xs text-accent mt-2">★ {repo.stargazers_count}</p>
                </a>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default ApiProject
