import { ProjectDetail } from "../../components";
import { projects } from "../../site-data";

export default function EsercitoPage() {
  return <ProjectDetail project={projects.find((item) => item.slug === "esercito")!} />;
}
