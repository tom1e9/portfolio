import { useState } from 'react'

function Contact() {
  // formData holds all three input values together in one object.
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  // submitted tracks whether the form has been successfully submitted.
  const [submitted, setSubmitted] = useState(false)

  // Runs on every keystroke in any input. It reads the input's "name"
  // attribute to know which field of formData to update.
  function handleChange(event) {
    const { name, value } = event.target
    setFormData((previousData) => ({ ...previousData, [name]: value }))
  }

  // Runs when the form is submitted. preventDefault() stops the page
  // from reloading, which is the default browser behavior for forms.
  function handleSubmit(event) {
    event.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="max-w-2xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-white mb-4 text-center">Contact Me</h2>
      <p className="text-slate-400 text-center mb-10">
        Have an opportunity, feedback, or just want to say hi? Send me a message below.
      </p>

      {/* Conditional rendering: show a thank-you message once submitted
          is true, otherwise show the form. */}
      {submitted ? (
        <div className="card-bg border border-accent rounded-xl p-8 text-center">
          <p className="text-accent text-lg font-semibold">Thank you, {formData.name}!</p>
          <p className="text-slate-700 dark:text-slate-300 mt-2">
            Your message has been received. I’ll get back to you soon.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="card-bg border border-surface-light rounded-lg px-4 py-3 text-slate-950 dark:text-slate-100 focus:outline-none focus:border-accent"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="card-bg border border-surface-light rounded-lg px-4 py-3 text-slate-950 dark:text-slate-100 focus:outline-none focus:border-accent"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="card-bg border border-surface-light rounded-lg px-4 py-3 text-slate-950 dark:text-slate-100 focus:outline-none focus:border-accent resize-none"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg bg-accent text-slate-900 font-semibold hover:bg-accent-dark hover:scale-[1.02] transition-transform duration-200"
          >
            Send Message
          </button>
        </form>
      )}
    </section>
  )
}

export default Contact
