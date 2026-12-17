import React from 'react';

const CONTACT_EMAIL = '21102003tai@gmail.com';

const links = [
  { label: 'Email', href: `mailto:${CONTACT_EMAIL}` },
  { label: 'GitHub', href: 'https://github.com/lehoangminhtai' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lehoangminhtai/' },
];

const inputClass =
  'w-full px-5 py-4 rounded-xl border border-border bg-background font-body text-sm text-hero-black placeholder:text-hero-black/50 focus:outline-none focus:border-hero-black/30 transition-colors';

// ponytail: mailto opens the visitor's mail app; swap for Formspree/Resend if you want in-page sending
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(String(f.get('subject')))}&body=${encodeURIComponent(body)}`;
};

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="relative z-10 px-8 py-32 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-sm font-body text-hero-black tracking-widest uppercase mb-4">Contact</p>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-hero-black" style={{ letterSpacing: '-1.5px' }}>
          Let's build something<br />
          <span className="text-hero-black italic">together.</span>
        </h2>
      </div>

      <div className="max-w-xl mx-auto">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="text-sm font-body px-5 py-2 rounded-full border border-border text-hero-black transition-colors hover:border-hero-black/30"
            >
              {l.label}
            </a>
          ))}
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <input name="name" type="text" placeholder="Name" required className={inputClass} />
            <input name="email" type="email" placeholder="Email" required className={inputClass} />
          </div>
          <input name="subject" type="text" placeholder="Subject" required className={inputClass} />
          <textarea name="message" rows={5} placeholder="Your message..." required className={`${inputClass} resize-none`} />
          <button
            type="submit"
            className="w-full rounded-full px-14 py-5 text-base bg-hero-black text-hero-white font-body transition-transform hover:scale-[1.02]"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
