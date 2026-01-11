'use client';

import { useEffect, useState } from 'react';

const tabs = [
  { label: 'About', id: 'about' },
  { label: 'Tickets', id: 'tickets' },
  { label: 'This is speakers section', id: 'speakers' },
  { label: 'This is workshop section', id: 'workshops' },
  { label: 'This is event sponsors', id: 'sponsors' },
  { label: 'This is partner', id: 'partners' },
];

export default function Tabs() {
  const [active, setActive] = useState('about');

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px', 
      }
    );

    tabs.forEach(tab => {
      const section = document.getElementById(tab.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-0 z-40 border-b bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto flex items-center gap-8 px-4 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => handleClick(tab.id)}
            className={`relative whitespace-nowrap py-4 text-sm font-medium
              ${active === tab.id
                ? 'text-black'
                : 'text-gray-500 hover:text-black'}
            `}
          >
            {tab.label}
            {active === tab.id && (
              <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-black" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
