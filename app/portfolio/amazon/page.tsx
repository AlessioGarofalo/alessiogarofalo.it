import { ProjectDetail } from "../../components";
import { projects } from "../../site-data";

export default function AmazonPage() {
  return <ProjectDetail project={projects.find((item) => item.slug === "amazon")!} />;
}
