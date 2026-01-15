import { Link } from "react-router-dom";

const ProjectCard = ({ project }) => {
    return (
        <div className="card ">
            <div className="row g-0">
                <div className="col-md-4">
                    <img src={project.img_src} className="img-fluid rounded-start" alt="..." />
                </div>
                <div className="col-md-8">
                    <div className="card-body">
                        <Link to={`${project.id}`}><h5 className="card-title">{project.title}</h5></Link>
                        <p className="card-text">{project.desc}</p>
                    </div>
                </div>
            </div>
        </div >

    )
}

export default ProjectCard;