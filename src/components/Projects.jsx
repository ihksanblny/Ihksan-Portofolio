import SectionWrapper from './SectionWrapper';
import ProjectCard from './ProjectCard';

export default function Projects({ projects }) {
  return (
    <SectionWrapper id="projects" title="Selected Works" subtitle="PORTFOLIO">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto grid-flow-row-dense auto-rows-[minmax(0,_1fr)]">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </SectionWrapper>
  );
}