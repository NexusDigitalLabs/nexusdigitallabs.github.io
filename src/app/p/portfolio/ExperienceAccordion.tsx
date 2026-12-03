'use client';

import { useState } from 'react';
import { EXPERIENCE, type Role } from './content';

function JobDetails({ job }: { job: Role }) {
  return (
    <div className="mt-5 space-y-6 border-t border-[var(--ndl-border)] pt-5">
      {job.projectUrl ? (
        <a
          href={job.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pf-link"
        >
          View on Play Store <span aria-hidden="true">↗</span>
        </a>
      ) : null}
      {job.projects.map((project) => (
        <div key={project.name} className="pf-mini">
          <h4 className="text-base font-medium text-[var(--ndl-text)] mb-2">{project.name}</h4>
          <p className="text-sm text-slate-400 font-light leading-relaxed mb-3">
            {project.description}
          </p>
          <ul className="space-y-1.5 mb-4 list-disc pl-5 marker:text-slate-600">
            {project.contributions.map((item) => (
              <li key={item.slice(0, 40)} className="text-sm text-slate-400 font-light leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
            {project.tech.map((t) => (
              <li key={t} className="pf-chip">{t}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function ExperienceAccordion() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div>
      <ol className="relative list-none p-0 m-0 space-y-4 before:absolute before:left-[0.4375rem] before:top-3 before:bottom-3 before:w-px before:bg-[var(--ndl-border)]">
        {EXPERIENCE.map((job, i) => {
          const key = `${job.company}-${job.period}`;
          const open = openKey === key;
          const current = i === 0;
          const projectNames = job.projects.map((p) => p.name).join(' · ');

          return (
            <li key={key} className="relative pl-8">
              <span
                className={`absolute left-0 top-6 h-[0.9375rem] w-[0.9375rem] rounded-full border-2 ${
                  current
                    ? 'border-blue-400 bg-blue-500/30 shadow-[0_0_0_4px_rgba(59,130,246,0.15)]'
                    : 'border-[var(--ndl-border)] bg-[var(--ndl-bg)]'
                }`}
                aria-hidden="true"
              />
              <article className="pf-card">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenKey(open ? null : key)}
                  className="w-full text-left p-5 sm:p-6 flex gap-4 items-start justify-between cursor-pointer rounded-[1.25rem]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500 mb-1.5">
                      {job.period}
                    </p>
                    <h3 className="text-lg font-medium tracking-tight text-[var(--ndl-text)]">
                      {job.company}
                    </h3>
                    <p className="text-sm text-slate-400 font-light mt-0.5">{job.role}</p>
                    {!open ? (
                      <p className="text-sm text-slate-500 mt-3 truncate">{projectNames}</p>
                    ) : null}
                  </div>
                  <span
                    className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--ndl-border)] text-slate-400 transition-transform duration-200 ${
                      open ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.75}>
                      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                {open ? (
                  <div className="px-5 pb-6 sm:px-6">
                    <JobDetails job={job} />
                  </div>
                ) : null}
              </article>
            </li>
          );
        })}
      </ol>
      <p className="text-sm text-slate-500 pt-4 pl-8">Open a role to see the projects behind it.</p>
    </div>
  );
}
