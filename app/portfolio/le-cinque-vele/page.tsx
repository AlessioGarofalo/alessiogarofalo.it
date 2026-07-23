import { ProjectDetail } from "../../components";
import { projects } from "../../site-data";

export default function LeCinqueVelePage() {
  return <ProjectDetail project={projects.find((item) => item.slug === "le-cinque-vele")!} />;
}
