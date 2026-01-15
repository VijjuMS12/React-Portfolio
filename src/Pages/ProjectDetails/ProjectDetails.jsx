import { Link, useParams } from "react-router-dom";
import { projectList } from "../../Data/projectList";

import "./ProjectDetails.css"

function ProjectDetails() {
    const { id } = useParams();

    const project = projectList.find((project) => project.id == id);

    if (!project) {
        return <h1>Project not found </h1>
    }

    return (
        <>
            <div className="container mt-5">
                <div className="card shadow-lg">
                    <div className="card-header bg-primary text-white">
                        <h3 className="mb-0">{project.title}</h3>
                    </div>

                    <div className="card-body">
                        <p className="text-muted">
                            <strong>Project ID:</strong> {id}
                        </p>

                        <img src={project.img_src} alt="Project Image" />

                        <h5>Description</h5>
                        <p>{project.desc}</p>

                        

                        <div className="row">
                            <div className="col-md-6">
                                <p>
                                    <strong>Duration:</strong> {project.duration}
                                </p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <strong>Status:</strong>{" "}
                                    <span className="badge bg-success">
                                        {project.status}
                                    </span>
                                </p>
                            </div>
                        </div>

                        <Link to="/project" className="btn btn-outline-primary mt-3">
                            ← Back to Projects
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProjectDetails;