import ProjectCard from "../../Components/Cards/Cards";
import { projectList } from "../../Data/projectList";

const ProjectPage = () => {
    return (
        <div className="container">
            {
                projectList.map((projects, index) => (
                    <ProjectCard projects={projects} key={projects.id} />
                ))
            }
        </div>
    )
}
export default ProjectPage;