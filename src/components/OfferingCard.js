import React from 'react';

export default function OfferingCard({ icon, title }) {
  return (
    <article
      className="bg-gradient-to-br from-white via-indigo-50 to-purple-50 rounded-lg p-6 flex flex-col gap-3 items-center justify-center text-center transform transition duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 border border-indigo-200 hover:border-purple-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      role="article"
      aria-labelledby={`offering-${title.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <div className="w-14 h-14 rounded-md bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg">
        {icon ?? (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </div>
      <h3 id={`offering-${title.replace(/\s+/g, '-').toLowerCase()}`} className="text-base font-semibold text-indigo-900">
        {title}
      </h3>
    </article>
  );
}
