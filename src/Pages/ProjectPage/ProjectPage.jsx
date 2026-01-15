import ProjectCard from "../../Components/Cards/Cards";
import { projectList } from "../../Data/projectList";

const ProjectPage = () => {
    return (
        <div className="container">
            {
                projectList.map((project, index) => (
                    <ProjectCard project={project} key={project.id} />
                ))
            }
        </div>
    )
}
export default ProjectPage;