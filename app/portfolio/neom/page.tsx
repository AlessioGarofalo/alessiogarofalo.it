import { ProjectDetail } from "../../components";
import { projects } from "../../site-data";

export default function NeomPage() {
  return <ProjectDetail project={projects.find((item) => item.slug === "neom")!} />;
}
