import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';

const ProjectCard = ({ title, description, image, tags, repoUrl, liveUrl, featured }) => {
  return (
    <div
      className={`group relative bg-dark-surface/40 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden flex flex-col ${featured ? 'md:col-span-2 md:flex-row' : ''} hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 ease-out h-full`}
    >
      {/* Abstract Glowing Background for cards without images */}
      {!image && (
         <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all duration-700 z-0 pointer-events-none"></div>
      )}

      {/* Image Container (Only rendered if image is present) */}
      {image && (
        <div className={`relative overflow-hidden ${featured ? 'w-full md:w-3/5 h-64 md:h-full min-h-[250px]' : 'h-48 sm:h-56 w-full shrink-0'}`}>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-transparent to-transparent group-hover:opacity-0 transition-opacity duration-500 z-10" />
          <img
            src={image}
            alt={title}
            onError={(e) => { e.target.style.display = 'none'; }}
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        </div>
      )}

      {/* Content Area */}
      <div className={`p-6 sm:p-8 flex flex-col relative z-10 h-full w-full ${featured && image ? 'md:w-2/5 justify-center' : ''}`}>
        
        {/* Icon for projects without images */}
        {!image && (
           <div className="mb-4 text-white/10 group-hover:text-primary/30 transition-colors duration-500">
              <FaCode size={36} />
           </div>
        )}

        <h3 className="text-xl sm:text-2xl font-serif text-white mb-3 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-6 font-light">
          {description}
        </p>

        {/* Tags Grid */}
        <div className="flex flex-wrap gap-2 mb-8 mt-auto">
          {tags.map(tag => (
            <span
              key={tag}
              className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-primary/90 border border-primary/20 bg-primary/5 px-3 py-1 rounded-full whitespace-nowrap"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex items-center space-x-6 pt-5 border-t border-white/10 mt-auto">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-sm text-text-muted hover:text-white transition-colors gap-2 group/link"
            >
              <FaGithub className="text-lg group-hover/link:text-primary transition-colors" />
              <span className="text-xs uppercase tracking-widest font-semibold transition-colors duration-300">Source</span>
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-sm text-text-muted hover:text-white transition-colors gap-2 group/link"
            >
              <FaExternalLinkAlt className="text-sm group-hover/link:text-primary transition-colors" />
              <span className="text-xs uppercase tracking-widest font-semibold transition-colors duration-300">Visit Live</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;