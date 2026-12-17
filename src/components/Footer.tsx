import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 px-5 sm:px-8 py-12 max-w-7xl mx-auto border-t border-black/10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <a href="/" className="font-display text-2xl tracking-tight text-hero-black">
          LHMT<sup className="text-xs align-super">®</sup>
        </a>

        <div className="flex items-center gap-6">
          {[
            ['GitHub', 'https://github.com/lehoangminhtai'],
            ['LinkedIn', 'https://www.linkedin.com/in/lehoangminhtai/'],
            ['Email', 'mailto:21102003tai@gmail.com'],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="text-sm font-body text-hero-black/80 transition-colors hover:text-hero-black"
            >
              {label}
              {href.startsWith('http') && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          ))}
        </div>

        <p className="text-sm font-body text-hero-black">
          © 2026 All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
