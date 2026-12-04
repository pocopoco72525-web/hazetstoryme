import React from 'react';

export default function HazetLogo({ size = 'md', showWordmark = false }) {
  const dim = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`${dim} rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden`}
        style={{ background: 'linear-gradient(145deg, #050609 15%, #0B0E14 60%, #161329 100%)' }}
      >
        <svg viewBox="0 0 44 44" className="w-[74%] h-[74%]" fill="none">
          <path d="M9 8H16V18.5H28V8H35V36H28V24.5H16V36H9V8Z" fill="#F8FAFC" />
          <polygon points="16,18.5 28,18.5 24.5,24.5 16,24.5" fill="#00E5FF" />
        </svg>
      </div>
      {showWordmark && (
        <div>
          <div className="font-sora font-extrabold tracking-wider text-base">HAZETSTORY</div>
          <div className="text-[10px] tracking-[0.22em] opacity-70">AI CREATIVE STUDIO</div>
        </div>
      )}
    </div>
  );
}
