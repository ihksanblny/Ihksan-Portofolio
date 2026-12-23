/* eslint-disable react/prop-types */
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaAward,
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaExternalLinkAlt,
  FaEye,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaLock,
  FaMapMarkerAlt,
  FaTimes,
} from 'react-icons/fa';
import {
  ALL_CERTIFICATIONS,
  ALL_EDUCATION,
  ALL_EXPERIENCE,
  ALL_ORGANIZATIONS,
  ALL_PROJECTS,
  BIOMES,
  LANGUAGES_SPOKEN,
  PROFILE,
  SKILL_LIST,
} from '../../data/planetData';
import { usePlanetStore } from '../../store/usePlanetStore';
import ExperienceTimelineCard from './ExperienceTimelineCard';

const EASE = [0.2, 0.7, 0.2, 1];

export default function BiomeOverlayCard({ isMobile }) {
  const cameraMode = usePlanetStore((s) => s.cameraMode);
  const activeBiomeId = usePlanetStore((s) => s.activeBiomeId);
  const drawerOpen = usePlanetStore((s) => s.drawerOpen);
  const returnToOrbit = usePlanetStore((s) => s.returnToOrbit);
  const focusBiome = usePlanetStore((s) => s.focusBiome);
  const openDrawer = usePlanetStore((s) => s.openDrawer);
  const selectedSkill = usePlanetStore((s) => s.selectedSkill);
  const setSelectedSkill = usePlanetStore((s) => s.setSelectedSkill);

  const [copied, setCopied] = useState(false);
  const [visitCount, setVisitCount] = useState(null);

  const biome = useMemo(
    () => BIOMES.find((b) => b.id === activeBiomeId) || null,
    [activeBiomeId]
  );

  useEffect(() => {
    if (activeBiomeId !== 'contact' || visitCount !== null) return;
    let active = true;
    fetch('https://api.counterapi.dev/v1/ihksanblny-portfolio/visits/up')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.count === 'number') {
          setVisitCount(data.count);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [activeBiomeId, visitCount]);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const matchingSkillProjects = useMemo(() => {
    if (!selectedSkill) return [];
    const sk = SKILL_LIST.find((s) => s.name === selectedSkill);
    if (!sk) return [];
    return ALL_PROJECTS.filter((p) => p.tags.some((t) => sk.matchTags.includes(t)));
  }, [selectedSkill]);

  const visible = cameraMode === 'biome' && Boolean(biome) && !drawerOpen;

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          key={biome.id}
          aria-label={biome.heading}
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.38, ease: EASE }}
          onWheel={(e) => e.stopPropagation()}
          className="fixed z-[8] pointer-events-auto hud-glass text-cream flex flex-col overflow-hidden"
          style={
            isMobile
              ? {
                  left: '12px',
                  right: '12px',
                  bottom: 'calc(120px + env(safe-area-inset-bottom, 0px))',
                  maxHeight: '50dvh',
                  borderRadius: '16px',
                  padding: '16px',
                  boxShadow: '0 14px 44px rgba(0, 0, 0, 0.5)',
                }
              : {
                  right: 'calc(40 * var(--u))',
                  top: 'calc(234 * var(--u))',
                  width: 'calc(405 * var(--u))',
                  maxHeight: 'calc(100dvh - 325 * var(--u))',
                  borderRadius: 'calc(16 * var(--u))',
                  padding: 'calc(20 * var(--u))',
                  boxShadow: '0 16px 48px rgba(0, 0, 0, 0.5)',
                }
          }
        >
          {/* Card header */}
          <div className="flex items-start justify-between gap-3 shrink-0 mb-3">
            <div>
              <div
                className="l tracking-wider"
                style={{ fontSize: 'calc(11 * var(--u))', color: biome.accent }}
              >
                {biome.subtitle}
              </div>
              <h2
                className="d text-cream m-0 mt-1"
                style={{ fontSize: isMobile ? '26px' : 'calc(32 * var(--u))' }}
              >
                {biome.heading}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Return to orbit"
              onClick={returnToOrbit}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-cream border-0 flex items-center justify-center cursor-pointer shrink-0 transition-colors"
            >
              <FaTimes size={13} />
            </button>
          </div>

          {/* Scrollable body */}
          <div className="overflow-y-auto pr-1 flex-1">
            {biome.id === 'origin' && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.fullName}
                    className="rounded-full object-cover border-2 border-gold/60 shrink-0"
                    style={{ width: 'calc(54 * var(--u))', height: 'calc(54 * var(--u))' }}
                  />
                  <div>
                    <div className="l text-cream" style={{ fontSize: 'calc(15.5 * var(--u))' }}>
                      {PROFILE.fullName}
                    </div>
                    <div
                      className="text-muted flex items-center gap-1.5 mt-0.5"
                      style={{ fontSize: 'calc(12 * var(--u))' }}
                    >
                      <FaMapMarkerAlt size={10} className="text-gold" />
                      <span>{PROFILE.location}</span>
                    </div>
                  </div>
                </div>

                <p
                  className="text-cream/85 m-0"
                  style={{ fontSize: 'calc(13.5 * var(--u))', lineHeight: 1.45 }}
                >
                  {PROFILE.bio}
                </p>

                {/* Education card */}
                <div className="rounded-[12px] bg-white/[0.04] border border-white/10 p-3">
                  <div className="l text-gold text-xs flex items-center gap-1.5 mb-2">
                    <FaGraduationCap size={13} />
                    <span>EDUCATION</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {ALL_EDUCATION.map((edu) => (
                      <div key={edu.institution} className="flex items-start justify-between gap-2">
                        <div>
                          <div
                            className="text-cream font-semibold"
                            style={{ fontSize: 'calc(13 * var(--u))' }}
                          >
                            {edu.institution}
                          </div>
                          <div
                            className="text-muted"
                            style={{ fontSize: 'calc(12 * var(--u))' }}
                          >
                            {edu.degree} · <span className="text-gold">{edu.detail}</span>
                          </div>
                        </div>
                        <span
                          className="text-muted shrink-0 tabular-nums"
                          style={{ fontSize: 'calc(11 * var(--u))' }}
                        >
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() => focusBiome('experience')}
                    className="l rounded-[99px] bg-gold hover:bg-cream text-cocoa border-0 cursor-pointer transition-colors"
                    style={{
                      height: 'calc(36 * var(--u))',
                      padding: '0 calc(16 * var(--u))',
                      fontSize: 'calc(12.5 * var(--u))',
                    }}
                  >
                    View Experience →
                  </button>
                  <button
                    type="button"
                    onClick={() => focusBiome('projects')}
                    className="l rounded-[99px] bg-white/10 hover:bg-white/20 text-cream border-0 cursor-pointer transition-colors"
                    style={{
                      height: 'calc(36 * var(--u))',
                      padding: '0 calc(14 * var(--u))',
                      fontSize: 'calc(12.5 * var(--u))',
                    }}
                  >
                    4 Projects
                  </button>
                </div>
              </div>
            )}

            {biome.id === 'experience' && <ExperienceTimelineCard />}

            {biome.id === 'projects' && (
              <div className="flex flex-col gap-3">
                {ALL_PROJECTS.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-[12px] bg-white/[0.04] border border-white/10"
                    style={{ padding: 'calc(13 * var(--u))' }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3
                          className="l text-cream m-0"
                          style={{ fontSize: 'calc(16 * var(--u))' }}
                        >
                          {project.title}
                        </h3>
                        <div
                          className="text-cyan"
                          style={{ fontSize: 'calc(11.5 * var(--u))', fontWeight: 600 }}
                        >
                          {project.subtitle}
                        </div>
                      </div>
                      {project.internal && (
                        <span
                          className="l shrink-0 inline-flex items-center gap-1 rounded-[99px] bg-white/10 text-muted px-2 py-0.5"
                          style={{ fontSize: 'calc(10 * var(--u))' }}
                        >
                          <FaLock size={8} />
                          <span>Internal</span>
                        </span>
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
                          className="rounded-[99px] bg-white/10 text-cream/90"
                          style={{
                            padding: '2px 8px',
                            fontSize: 'calc(10.5 * var(--u))',
                            fontWeight: 600,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {(project.repoUrl || project.liveUrl) && (
                      <div className="flex flex-wrap gap-2 mt-2.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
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
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="l inline-flex items-center gap-1.5 rounded-[99px] bg-white/10 hover:bg-gold text-cream hover:text-cocoa no-underline transition-colors"
                            style={{
                              height: 'calc(30 * var(--u))',
                              padding: '0 calc(12 * var(--u))',
                              fontSize: 'calc(11.5 * var(--u))',
                            }}
                          >
                            <FaGithub size={11} />
                            <span>GitHub Repo</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {biome.id === 'certs' && (
              <div className="flex flex-col gap-3">
                {/* Organization Leadership */}
                <div className="rounded-[12px] bg-white/[0.04] border border-white/10 p-3">
                  <div className="l text-gold text-xs mb-2">ORGANIZATION & LEADERSHIP</div>
                  <div className="flex flex-col gap-2">
                    {ALL_ORGANIZATIONS.map((org) => (
                      <div key={org.role} className="flex items-start justify-between gap-2">
                        <div>
                          <div
                            className="text-cream font-semibold"
                            style={{ fontSize: 'calc(13 * var(--u))' }}
                          >
                            {org.role}
                          </div>
                          <div className="text-muted" style={{ fontSize: 'calc(11.5 * var(--u))' }}>
                            {org.organization}
                          </div>
                        </div>
                        <span
                          className="text-gold shrink-0 tabular-nums"
                          style={{ fontSize: 'calc(11 * var(--u))' }}
                        >
                          {org.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6 Courses & Certifications */}
                <div className="flex flex-col gap-2">
                  <div className="l text-cyan text-xs flex items-center gap-1.5">
                    <FaAward size={12} />
                    <span>COURSES & CERTIFICATIONS ({ALL_CERTIFICATIONS.length})</span>
                  </div>
                  {ALL_CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-[10px] bg-white/[0.04] border border-white/10 px-3 py-2 flex items-start justify-between gap-2"
                    >
                      <div>
                        <div
                          className="text-cream font-semibold"
                          style={{ fontSize: 'calc(13 * var(--u))' }}
                        >
                          {cert.title}
                        </div>
                        <div className="text-muted" style={{ fontSize: 'calc(11.5 * var(--u))' }}>
                          {cert.issuer}
                        </div>
                      </div>
                      <span
                        className="text-muted shrink-0 tabular-nums"
                        style={{ fontSize: 'calc(10.5 * var(--u))' }}
                      >
                        {cert.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {biome.id === 'skills' && (
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap gap-2 mb-1">
                  {LANGUAGES_SPOKEN.map((lang) => (
                    <span
                      key={lang.name}
                      className="l rounded-[99px] bg-gold/15 text-gold border border-gold/30 px-2.5 py-1"
                      style={{ fontSize: 'calc(11 * var(--u))' }}
                    >
                      {lang.name} · {lang.level}
                    </span>
                  ))}
                </div>

                <p className="text-muted m-0" style={{ fontSize: 'calc(12 * var(--u))' }}>
                  Click any skill to highlight matching flagship projects:
                </p>

                {SKILL_LIST.map((sk) => {
                  const isSelected = selectedSkill === sk.name;
                  return (
                    <button
                      key={sk.name}
                      type="button"
                      onClick={() => setSelectedSkill(isSelected ? null : sk.name)}
                      className={`w-full text-left rounded-[10px] border cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-gold/15 border-gold/60'
                          : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.08]'
                      }`}
                      style={{ padding: 'calc(8 * var(--u)) calc(11 * var(--u))' }}
                    >
                      <div
                        className="flex items-center justify-between text-cream"
                        style={{ fontSize: 'calc(13 * var(--u))', fontWeight: 600 }}
                      >
                        <span>
                          {sk.name}{' '}
                          <span className="text-muted font-normal text-xs">· {sk.group}</span>
                        </span>
                        <span className="l text-gold" style={{ fontSize: 'calc(11 * var(--u))' }}>
                          {sk.tier}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mt-1.5">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${sk.level}%`,
                            backgroundColor: isSelected ? '#5EEAD4' : '#E6B94C',
                          }}
                        />
                      </div>
                    </button>
                  );
                })}

                {selectedSkill && (
                  <div className="rounded-[10px] bg-cyan/10 border border-cyan/30 p-3 mt-1">
                    <div className="l text-cyan text-xs mb-1.5">
                      Matching projects ({matchingSkillProjects.length})
                    </div>
                    {matchingSkillProjects.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {matchingSkillProjects.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => focusBiome('projects')}
                            className="l rounded-[99px] bg-space/80 hover:bg-gold text-cream hover:text-cocoa border-0 cursor-pointer px-2.5 py-1 text-xs transition-colors"
                          >
                            {p.title}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span className="text-xs text-muted">
                        Applied across coursework & technical labs.
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {biome.id === 'contact' && (
              <div className="flex flex-col gap-3">
                <p
                  className="text-cream/85 m-0"
                  style={{ fontSize: 'calc(13.5 * var(--u))', lineHeight: 1.45 }}
                >
                  Open to Software Engineering, Backend, Full-Stack, and Cloud opportunities.
                  Based in {PROFILE.location}.
                </p>

                {/* Quick CV Snapshot */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'GPA (ITN Malang)', value: PROFILE.gpa },
                    { label: 'Experiences', value: `${ALL_EXPERIENCE.length} Roles` },
                    { label: 'Flagship Projects', value: `${ALL_PROJECTS.length} Systems` },
                    { label: 'Certifications', value: `${ALL_CERTIFICATIONS.length} Verified` },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[10px] bg-white/[0.04] border border-white/10 px-3 py-2"
                    >
                      <div className="l text-gold" style={{ fontSize: 'calc(14 * var(--u))' }}>
                        {stat.value}
                      </div>
                      <div className="text-muted" style={{ fontSize: 'calc(11 * var(--u))' }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="l inline-flex items-center gap-2 rounded-[99px] bg-gold hover:bg-cream text-cocoa no-underline transition-colors"
                    style={{
                      height: 'calc(38 * var(--u))',
                      padding: '0 calc(16 * var(--u))',
                      fontSize: 'calc(12.5 * var(--u))',
                    }}
                  >
                    <FaEnvelope size={12} />
                    <span>Email me</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="l inline-flex items-center gap-1.5 rounded-[99px] bg-white/10 hover:bg-white/20 text-cream border-0 cursor-pointer transition-colors"
                    style={{
                      height: 'calc(38 * var(--u))',
                      padding: '0 calc(13 * var(--u))',
                      fontSize: 'calc(12.5 * var(--u))',
                    }}
                  >
                    {copied ? <FaCheck size={11} className="text-cyan" /> : <FaCopy size={11} />}
                    <span>{copied ? 'Copied!' : PROFILE.email}</span>
                  </button>
                </div>

                <div className="flex gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="l flex-1 inline-flex items-center justify-center gap-2 rounded-[99px] bg-white/10 hover:bg-white/20 text-cream no-underline transition-colors"
                    style={{ height: 'calc(36 * var(--u))', fontSize: 'calc(12.5 * var(--u))' }}
                  >
                    <FaGithub size={14} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="l flex-1 inline-flex items-center justify-center gap-2 rounded-[99px] bg-white/10 hover:bg-white/20 text-cream no-underline transition-colors"
                    style={{ height: 'calc(36 * var(--u))', fontSize: 'calc(12.5 * var(--u))' }}
                  >
                    <FaLinkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => openDrawer('experience')}
                  className="l w-full rounded-[99px] bg-white/10 hover:bg-gold text-cream hover:text-cocoa border-0 cursor-pointer transition-colors"
                  style={{ height: 'calc(36 * var(--u))', fontSize: 'calc(12.5 * var(--u))' }}
                >
                  Open Full CV Dossier
                </button>

                {visitCount !== null && (
                  <div className="flex items-center gap-2 text-xs text-muted pt-1">
                    <FaEye className="text-gold" />
                    <span>
                      <strong className="text-cream tabular-nums">
                        {visitCount.toLocaleString()}
                      </strong>{' '}
                      total portfolio visits
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
