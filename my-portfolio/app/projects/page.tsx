import { getAllProjects } from "@/lib/get-project-data"
import ProjectsClient from "./ProjectsClient"

export default function ProjectsPage() {
  const projects = getAllProjects()
  return <ProjectsClient projects={projects} />
}
