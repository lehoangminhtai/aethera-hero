import React from 'react';

const navItems = [
  { label: 'Home', href: '#', active: true },
  { label: 'Projects', href: '#projects', active: false },
  { label: 'Skills', href: '#skills', active: false },
  { label: 'About', href: '#about', active: false },
  { label: 'Contact', href: '#contact', active: false },
];

const Navbar: React.FC = () => {
  return (
    <nav className="relative z-10 w-full">
      <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-6 max-w-7xl mx-auto">
        <a href="/" className="font-display text-2xl sm:text-3xl tracking-tight text-hero-black whitespace-nowrap">
          Le Hoang Minh Tai<sup className="text-sm align-super">®</sup>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="relative text-sm font-body text-hero-black/80 transition-colors hover:text-hero-black after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-hero-black after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="button-smooth shrink-0 rounded-full px-5 sm:px-6 py-2.5 text-sm bg-hero-black text-hero-white font-body">
          Get in Touch
        </a>
      </div>

      {/* Mobile: same links, horizontally scrollable */}
      <ul className="md:hidden flex gap-6 overflow-x-auto px-5 pb-2 -mt-2 text-sm font-body text-hero-black/80 [scrollbar-width:none]">
        {navItems.slice(1).map((item) => (
          <li key={item.label} className="shrink-0">
            <a href={item.href} className="py-2 inline-block">{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
