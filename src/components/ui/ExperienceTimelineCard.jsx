import { useState } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { ALL_EXPERIENCE } from '../../data/planetData';

export default function ExperienceTimelineCard() {
  const [selectedId, setSelectedId] = useState(ALL_EXPERIENCE[0].id);
  const current = ALL_EXPERIENCE.find((item) => item.id === selectedId) || ALL_EXPERIENCE[0];

  return (
    <div className="flex flex-col gap-3">
      {/* 4 Experience timeline selector pills */}
      <div className="flex flex-wrap gap-1.5">
        {ALL_EXPERIENCE.map((exp, idx) => {
          const active = exp.id === current.id;
          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => setSelectedId(exp.id)}
              className={`l rounded-[99px] border cursor-pointer transition-colors ${
                active
                  ? 'bg-gold text-cocoa border-gold'
                  : 'bg-white/5 text-cream/80 border-white/10 hover:bg-white/10'
              }`}
              style={{
                padding: 'calc(5 * var(--u)) calc(10 * var(--u))',
                fontSize: 'calc(11 * var(--u))',
              }}
            >
              0{idx + 1} · {exp.type}
            </button>
          );
        })}
      </div>

      {/* Active experience details */}
      <div
        className="rounded-[12px] bg-white/[0.04] border border-white/10"
        style={{ padding: 'calc(14 * var(--u))' }}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="l text-cream m-0" style={{ fontSize: 'calc(16.5 * var(--u))' }}>
              {current.role}
            </h3>
            <p
              className="text-gold m-0"
              style={{ fontSize: 'calc(12.5 * var(--u))', fontWeight: 600, marginTop: '2px' }}
            >
              {current.company}
            </p>
          </div>
          <span
            className="l shrink-0 rounded-[99px] bg-gold/15 text-gold border border-gold/30"
            style={{
              padding: '3px 9px',
              fontSize: 'calc(10.5 * var(--u))',
            }}
          >
            {current.period}
          </span>
        </div>

        <ul
          className="m-0 pl-4 flex flex-col gap-1.5 text-cream/85"
          style={{
            fontSize: 'calc(12.8 * var(--u))',
            lineHeight: 1.4,
            marginTop: 'calc(10 * var(--u))',
          }}
        >
          {current.highlights.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5" style={{ marginTop: 'calc(12 * var(--u))' }}>
          {current.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-[99px] bg-white/10 text-cream/90"
              style={{
                padding: '2px 8px',
                fontSize: 'calc(10.5 * var(--u))',
                fontWeight: 600,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {(current.liveUrl || current.repoUrl) && (
          <div className="flex flex-wrap gap-2 mt-3 pt-2.5 border-t border-white/10">
            {current.liveUrl && (
              <a
                href={current.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="l inline-flex items-center gap-1.5 rounded-[99px] bg-gold hover:bg-cream text-cocoa no-underline transition-colors"
                style={{
                  height: 'calc(30 * var(--u))',
                  padding: '0 calc(12 * var(--u))',
                  fontSize: 'calc(11.5 * var(--u))',
                }}
              >
                <span>Live</span>
                <FaExternalLinkAlt size={9} />
              </a>
            )}
            {current.repoUrl && (
              <a
                href={current.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="l inline-flex items-center gap-1.5 rounded-[99px] bg-white/10 hover:bg-white/20 text-cream no-underline transition-colors"
                style={{
                  height: 'calc(30 * var(--u))',
                  padding: '0 calc(12 * var(--u))',
                  fontSize: 'calc(11.5 * var(--u))',
                }}
              >
                <FaGithub size={11} />
                <span>Related Repo</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
