import ExtLink from './ExtLink';

interface ProjectLink {
  name: string;
  url: string;
}
interface ProjectData {
  title: string;
  subtitle?: string;
  description?: string;
  img?: string;
  tech?: string[];
  bullets?: string[];
  links?: ProjectLink[];
}
interface ProjectProps {
  project: ProjectData;
  index: number;
}

const TechBadge = ({ label }: { label: string }) => (
  <span
    className="
      inline-block text-xs font-semibold px-2 py-0.5 rounded-md
      bg-gray-100 text-gray-800 ring-1 ring-gray-200
      dark:bg-gray-800/60 dark:text-gray-200 dark:ring-gray-700
    "
  >
    {label}
  </span>
);

const ProjectItem = ({ project }: ProjectProps): JSX.Element => {
  return (
    <div
      className="
        mb-8 w-full overflow-hidden rounded-xl border
        border-gray-200 hover:shadow-sm transition-shadow
        bg-transparent shadow-sm/0
        dark:border-gray-700 dark:hover:shadow-none
        lg:flex lg:flex-row
      "
    >
      {/* Image */}
      {project.img ? (
        <img
          className="h-56 w-full object-cover lg:h-auto lg:w-5/12"
          src={project.img}
          alt={project.title || 'Project image'}
        />
      ) : (
        <div className="h-56 w-full bg-gray-100 dark:bg-gray-800 lg:h-auto lg:w-5/12" />
      )}

      {/* Content */}
      <div className="w-full p-6 lg:w-7/12">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 leading-snug">
          {project.title}
        </h3>

        {project.subtitle && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
            {project.subtitle}
          </p>
        )}

        {/* Tech badges */}
        {Array.isArray(project.tech) && project.tech.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {project.tech.map((t, i) => (
              <TechBadge key={`${t}-${i}`} label={t} />
            ))}
          </div>
        )}

        {/* Description */}
        {project.description && (
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-3">
            {project.description}
          </p>
        )}

        {/* Bullets */}
        {Array.isArray(project.bullets) && project.bullets.length > 0 && (
          <ul className="mt-3 space-y-1 text-sm text-gray-700 dark:text-gray-300 list-disc pl-5">
            {project.bullets.map((b, i) => (
              <li key={`${project.title}-b-${i}`}>{b}</li>
            ))}
          </ul>
        )}

        {/* Links */}
        {Array.isArray(project.links) && project.links.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-3 justify-end text-sm">
            {project.links.map((l, i) => (
              <ExtLink
                key={`${l.name}-${i}`}
                href={l.url}
              >
                {l.name}
              </ExtLink>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectItem;
