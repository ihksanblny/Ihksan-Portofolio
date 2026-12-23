/* eslint-disable react/prop-types */
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaAward,
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaLock,
  FaTimes,
} from 'react-icons/fa';
import {
  ALL_CERTIFICATIONS,
  ALL_EDUCATION,
  ALL_EXPERIENCE,
  ALL_ORGANIZATIONS,
  ALL_PROJECTS,
  LANGUAGES_SPOKEN,
  PROFILE,
  SKILL_LIST,
} from '../../data/planetData';
import { usePlanetStore } from '../../store/usePlanetStore';

const EASE = [0.2, 0.7, 0.2, 1];

export default function PortfolioDrawer({ isMobile }) {
  const drawerOpen = usePlanetStore((s) => s.drawerOpen);
  const drawerTab = usePlanetStore((s) => s.drawerTab);
  const closeDrawer = usePlanetStore((s) => s.closeDrawer);
  const setDrawerTab = usePlanetStore((s) => s.setDrawerTab);
  const focusBiome = usePlanetStore((s) => s.focusBiome);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <motion.aside
          role="dialog"
          aria-label="Muhammad Nur Ihksan Balany CV & Portfolio"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.38, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          className="fixed z-[12] hud-glass text-cream flex flex-col overflow-hidden"
          style={
            isMobile
              ? {
                  left: '12px',
                  right: '12px',
                  top: '58px',
                  maxHeight: 'calc(100dvh - 80px)',
                  padding: '18px 16px 20px',
                  borderRadius: '16px',
                  boxShadow: '0 18px 52px rgba(0, 0, 0, 0.6)',
                }
              : {
                  right: 'calc(40 * var(--u))',
                  top: 'calc(78 * var(--u))',
                  width: 'calc(455 * var(--u))',
                  maxHeight: 'calc(100dvh - 110 * var(--u))',
                  padding: 'calc(22 * var(--u)) calc(24 * var(--u)) calc(24 * var(--u))',
                  borderRadius: 'calc(16 * var(--u))',
                  boxShadow: '0 18px 52px rgba(0, 0, 0, 0.6)',
                }
          }
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.fullName}
                className="rounded-full object-cover shrink-0 border-2 border-gold/60"
                style={{ width: 'calc(46 * var(--u))', height: 'calc(46 * var(--u))' }}
              />
              <div className="min-w-0">
                <h2
                  className="d text-cream m-0 truncate"
                  style={{ fontSize: 'calc(24 * var(--u))' }}
                >
                  {PROFILE.name}
                </h2>
                <p
                  className="text-gold m-0 truncate"
                  style={{ fontSize: 'calc(12.5 * var(--u))', fontWeight: 600 }}
                >
                  {PROFILE.role} · {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-full flex items-center justify-center text-cream/80 hover:text-gold hover:bg-white/10 transition-colors"
              >
                <FaGithub size={15} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full flex items-center justify-center text-cream/80 hover:text-gold hover:bg-white/10 transition-colors"
              >
                <FaLinkedin size={15} />
              </a>
              <button
                type="button"
                aria-label="Close portfolio drawer"
                onClick={closeDrawer}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-cream border-0 cursor-pointer transition-colors ml-1"
              >
                <FaTimes size={13} />
              </button>
            </div>
          </div>

          {/* 4 CV Tabs */}
          <div
            className="grid grid-cols-4 gap-1 rounded-[99px] bg-white/[0.06] p-1 shrink-0"
            style={{ marginTop: 'calc(14 * var(--u))', marginBottom: 'calc(14 * var(--u))' }}
          >
            {[
              { id: 'experience', label: `Work (${ALL_EXPERIENCE.length})` },
              { id: 'projects', label: `Projects (${ALL_PROJECTS.length})` },
              { id: 'skills', label: 'Skills & Certs' },
              { id: 'contact', label: 'Profile' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setDrawerTab(t.id)}
                className={`l rounded-[99px] border-0 cursor-pointer transition-colors whitespace-nowrap ${
                  drawerTab === t.id
                    ? 'bg-gold text-cocoa'
                    : 'bg-transparent text-cream/80 hover:bg-white/10'
                }`}
                style={{ height: 'calc(32 * var(--u))', fontSize: 'calc(11.5 * var(--u))' }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto pr-1 flex-1">
            {drawerTab === 'experience' && (
              <div className="flex flex-col gap-3">
                {ALL_EXPERIENCE.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-[12px] bg-white/[0.04] border border-white/10"
                    style={{ padding: 'calc(13 * var(--u))' }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3
                          className="l text-cream m-0"
                          style={{ fontSize: 'calc(15.5 * var(--u))' }}
                        >
                          {exp.role}
                        </h3>
                        <div
                          className="text-gold"
                          style={{ fontSize: 'calc(12.5 * var(--u))', fontWeight: 600 }}
                        >
                          {exp.company}
                        </div>
                      </div>
                      <span
                        className="l shrink-0 rounded-[99px] bg-gold/15 text-gold px-2.5 py-0.5"
                        style={{ fontSize: 'calc(10.5 * var(--u))' }}
                      >
                        {exp.period}
                      </span>
                    </div>
                    <ul
                      className="m-0 pl-4 mt-2 flex flex-col gap-1 text-cream/85"
                      style={{ fontSize: 'calc(12.5 * var(--u))', lineHeight: 1.38 }}
                    >
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1 mt-2.5">
                      {exp.stack.map((st) => (
                        <span
                          key={st}
                          className="rounded-[99px] bg-white/10 text-cream/90 px-2 py-0.5"
                          style={{ fontSize: 'calc(10.5 * var(--u))', fontWeight: 600 }}
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Organization roles */}
                <div className="rounded-[12px] bg-white/[0.04] border border-white/10 p-3">
                  <div className="l text-cyan text-xs mb-2">ORGANIZATION & LEADERSHIP</div>
                  <div className="flex flex-col gap-2">
                    {ALL_ORGANIZATIONS.map((org) => (
                      <div key={org.role} className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-cream font-semibold text-sm">{org.role}</div>
                          <div className="text-muted text-xs">{org.organization}</div>
                        </div>
                        <span className="text-gold text-xs shrink-0">{org.period}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {drawerTab === 'projects' && (
              <div className="flex flex-col gap-3">
                {ALL_PROJECTS.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-[12px] bg-white/[0.04] border border-white/10"
                    style={{ padding: 'calc(13 * var(--u))' }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="l text-cream" style={{ fontSize: 'calc(15.5 * var(--u))' }}>
                          {project.title}
                        </span>
                        <div
                          className="text-cyan"
                          style={{ fontSize: 'calc(11.5 * var(--u))', fontWeight: 600 }}
                        >
                          {project.subtitle}
                        </div>
                      </div>
                      {project.internal ? (
                        <span
                          className="l shrink-0 inline-flex items-center gap-1 rounded-[99px] bg-white/10 text-muted px-2 py-0.5"
                          style={{ fontSize: 'calc(10 * var(--u))' }}
                        >
                          <FaLock size={8} />
                          <span>Internal</span>
                        </span>
                      ) : (
                        project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="l shrink-0 inline-flex items-center gap-1 rounded-[99px] bg-gold hover:bg-cream text-cocoa no-underline px-2.5 py-1 transition-colors"
                            style={{ fontSize: 'calc(11 * var(--u))' }}
                          >
                            <FaGithub size={11} />
                            <span>GitHub</span>
                          </a>
                        )
                      )}
                    </div>

                    <ul
                      className="m-0 pl-4 mt-2 flex flex-col gap-1 text-cream/85"
                      style={{ fontSize: 'calc(12.5 * var(--u))', lineHeight: 1.38 }}
                    >
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1 mt-2.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[99px] bg-white/10 text-cream/85 px-2 py-0.5"
                          style={{ fontSize: 'calc(10.5 * var(--u))', fontWeight: 600 }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {drawerTab === 'skills' && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES_SPOKEN.map((lang) => (
                    <span
                      key={lang.name}
                      className="l rounded-[99px] bg-gold/15 text-gold border border-gold/30 px-2.5 py-1 text-xs"
                    >
                      {lang.name} · {lang.level}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col gap-2.5">
                  {SKILL_LIST.map((skill) => (
                    <div key={skill.name}>
                      <div
                        className="flex items-center justify-between text-cream"
                        style={{ fontSize: 'calc(13.5 * var(--u))', fontWeight: 600 }}
                      >
                        <span>
                          {skill.name}{' '}
                          <span className="text-muted text-xs font-normal">· {skill.group}</span>
                        </span>
                        <span className="l text-gold text-xs">{skill.tier}</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mt-1">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-gold to-cyan"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
                  <div className="l text-cyan text-xs flex items-center gap-1.5">
                    <FaAward size={12} />
                    <span>COURSES & CERTIFICATIONS ({ALL_CERTIFICATIONS.length})</span>
                  </div>
                  {ALL_CERTIFICATIONS.map((c) => (
                    <div
                      key={c.title}
                      className="flex items-start justify-between gap-2 text-xs py-1 border-b border-white/5 last:border-0"
                    >
                      <div>
                        <div className="text-cream font-semibold">{c.title}</div>
                        <div className="text-muted">{c.issuer}</div>
                      </div>
                      <span className="text-muted shrink-0">{c.period}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {drawerTab === 'contact' && (
              <div className="flex flex-col gap-3">
                <p
                  className="text-cream/85 m-0"
                  style={{ fontSize: 'calc(13.5 * var(--u))', lineHeight: 1.48 }}
                >
                  {PROFILE.bio}
                </p>

                <div className="rounded-[12px] bg-white/[0.04] border border-white/10 p-3">
                  <div className="l text-gold text-xs flex items-center gap-1.5 mb-2">
                    <FaGraduationCap size={13} />
                    <span>EDUCATION</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {ALL_EDUCATION.map((edu) => (
                      <div key={edu.institution} className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-cream font-semibold text-sm">{edu.institution}</div>
                          <div className="text-muted text-xs">
                            {edu.degree} · <span className="text-gold">{edu.detail}</span>
                          </div>
                        </div>
                        <span className="text-muted text-xs shrink-0">{edu.period}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="l w-full inline-flex items-center justify-center gap-2 rounded-[99px] bg-gold hover:bg-cream text-cocoa no-underline transition-colors"
                  style={{ height: 'calc(42 * var(--u))', fontSize: 'calc(13.5 * var(--u))' }}
                >
                  <FaEnvelope size={13} />
                  <span>{PROFILE.email}</span>
                </a>
                <div className="flex gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="l flex-1 inline-flex items-center justify-center gap-2 rounded-[99px] bg-white/10 hover:bg-white/20 text-cream no-underline transition-colors"
                    style={{ height: 'calc(38 * var(--u))', fontSize: 'calc(13 * var(--u))' }}
                  >
                    <FaGithub size={14} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="l flex-1 inline-flex items-center justify-center gap-2 rounded-[99px] bg-white/10 hover:bg-white/20 text-cream no-underline transition-colors"
                    style={{ height: 'calc(38 * var(--u))', fontSize: 'calc(13 * var(--u))' }}
                  >
                    <FaLinkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => focusBiome('experience')}
                  className="l w-full rounded-[99px] bg-white/10 hover:bg-gold text-cream hover:text-cocoa border-0 cursor-pointer transition-colors"
                  style={{ height: 'calc(38 * var(--u))', fontSize: 'calc(13 * var(--u))' }}
                >
                  Explore on 3D Planet →
                </button>
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
