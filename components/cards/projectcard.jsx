
function ProjectCard({ image, title, detail, status, }) {
    return (
        <div className="project-card" >
            <div >{image} </div>
            <h4>{title}</h4>
            <p>{status}</p>

        </div>
    )

}
export default ProjectCard;