
import ProjectCard from "./ProjectCard";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "React DSA Visualizer",
      description: "An interactive application to visualize data structures and algorithms."
    },
    {
      id: 2,
      title: "Gemini AI Chat App",
      description: "A chat application built using React and Gemini API."
    },
    {
      id: 3,
      title: "C++ Compiler",
      description: "A compiler project involving lexical analysis and token generation."
    }
  ];

  return (
    <section className="projects">
      <h2>My Projects</h2>

      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          description={project.description}
        />
      ))}
    </section>
  );
}

export default Projects;
