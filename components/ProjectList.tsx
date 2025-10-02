import ProjectItem from './ProjectItem';
import data from './data/projects.json';

const ProjectList = (): JSX.Element => {
  return (
    <section className="grid w-full" id="projects">
      <h2 className="text-xl font-bold mt-12 mb-4 text-purple-700">PROJECTS</h2>
      <div>
        {Array.isArray(data) &&
          data.map((project, index) => (
            <ProjectItem project={project} index={index} key={`${project.title}-${index}`} />
          ))}
      </div>
    </section>
  );
};

export default ProjectList;
