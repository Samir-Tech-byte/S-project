import ProjectCard from "../components/cards/projectcard.jsx";
import { useState } from "react";

function Projects() {
    const projects = [{
        id: "P1",
        name: "samir-web-services",
        status: "In progress",
        image: <img src="/logo.png" alt="Logo" width="245" height="200" style={{
            objectFit: "cover", borderTopLeftRadius: "10px", borderTopRightRadius: "10px"
        }} />
    },
    {
        id: "P2",
        name: "Management-system",
        status: "completed",
        image: <img src="/img1.jpg" alt="Mtaani" width="245" height="200" style={{
            objectFit: "cover", borderTopLeftRadius: "10px", borderTopRightRadius: "10px"
        }} />
    },

    {
        id: "P2",
        name: "Management-system",
        status: "completed",
        image: <img src="/img1.jpg" alt="Mtaani" width="245" height="200" style={{
            objectFit: "cover", borderTopLeftRadius: "10px", borderTopRightRadius: "10px"
        }} />
    }
    ];

    const [selectedProject, setSelectedProject] = useState(null)



    return (
        <div className="featured-projects-container">
            <section className="projects-title"><h1>Featured projects</h1></section>
            <div className="project-container">
                {projects.map((project) => <ProjectCard
                    key={project.id}
                    image={project.image}
                    title={project.name}
                    status={project.status}
                />)}
                
            </div>
<h1>Currrently Learning git and github collaboration <h1/>
        </div>
    )
}

export default Projects;
