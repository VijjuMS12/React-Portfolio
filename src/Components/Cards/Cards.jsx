const ProjectCard = ({ projects }) => {
    return (
        <div className="card ">
            <div className="row g-0">
                <div className="col-md-4">
                    <img src={projects.img_src} className="img-fluid rounded-start" alt="..." />
                </div>
                <div className="col-md-8">
                    <div className="card-body">
                        <h5 className="card-id">{projects.id}</h5>
                        <h5 className="card-title">{projects.title}</h5>

                        <p className="card-text">{projects.desc}</p>
                    </div>
                </div>
            </div>
        </div >

    )
}

export default ProjectCard;