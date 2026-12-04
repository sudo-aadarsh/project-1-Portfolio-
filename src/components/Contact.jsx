import { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const Contact = () => {
  const [status, setStatus] = useState({
    submitting: false,
    succeeded: false,
    error: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, succeeded: false, error: null });

    const form = e.target;
    const formData = new FormData(form);

    try {
      const formId = import.meta.env.VITE_FORMSPREE_ID || 'xgoqwlkz';

      if (!formId || formId === 'YOUR_FORMSPREE_ID') {
        setStatus({
          submitting: false,
          succeeded: false,
          error: 'Form not configured. Please add your VITE_FORMSPREE_ID.',
        });
        return;
      }

      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus({ submitting: false, succeeded: true, error: null });
        form.reset();
      } else {
        const data = await response.json();
        setStatus({
          submitting: false,
          succeeded: false,
          error: data.errors
            ? data.errors.map((err) => err.message).join(', ')
            : 'Something went wrong. Please try again.',
        });
      }
    } catch {
      setStatus({
        submitting: false,
        succeeded: false,
        error: 'Failed to send message. Please check your internet connection.',
      });
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <h2 className="font-display font-bold text-ink mb-6">Get in touch</h2>
          <p className="lead text-ink-2 mb-10 max-w-[38ch]">
            Open to discussing new projects, systems work, and engineering roles.
          </p>

          <div className="space-y-6 border-t border-rule pt-6">
            <div className="flex items-start gap-4">
              <FaEnvelope size={16} className="text-muted mt-1 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs text-muted">Email</div>
                <a
                  href="mailto:jhaaadarsh2988@gmail.com"
                  className="text-base font-medium text-ink hover:text-mark transition-colors"
                >
                  jhaaadarsh2988@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaMapMarkerAlt size={16} className="text-muted mt-1 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs text-muted">Location</div>
                <div className="text-base font-medium text-ink">India</div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-rule flex items-center gap-6 text-sm text-muted">
            <a
              href="https://github.com/sudo-aadarsh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mark transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aadarsh-jha-b87a6b26b/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mark transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/im_adars_h/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mark transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-paper-2 rounded-card p-8 md:p-12">
          {status.succeeded ? (
            <div className="py-12">
              <FaCheckCircle size={28} className="text-success mb-4" aria-hidden="true" />
              <h3 className="text-2xl font-display font-bold text-ink mb-2">Message sent</h3>
              <p className="text-ink-2 mb-8">
                Thank you for reaching out. I’ll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus({ ...status, succeeded: false })}
                className="btn btn--secondary"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-ink-2 mb-2">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    className="input-line"
                    placeholder="Aadarsh Jha"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-ink-2 mb-2">
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    className="input-line"
                    placeholder="hello@aadarsh.dev"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-ink-2 mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows="4"
                  className="input-line resize-none"
                  placeholder="How can we collaborate?"
                />
              </div>

              {status.error && (
                <div className="flex items-center gap-3 text-error text-sm py-3 border-l-2 border-error pl-4">
                  <FaExclamationCircle className="shrink-0" aria-hidden="true" />
                  <p>{status.error}</p>
                </div>
              )}

              <button
                disabled={status.submitting}
                type="submit"
                className="btn btn--primary w-full sm:w-auto"
              >
                {status.submitting ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
