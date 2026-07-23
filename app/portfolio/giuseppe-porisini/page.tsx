import { ProjectDetail } from "../../components";
import { projects } from "../../site-data";

export default function GiuseppePorisiniPage() {
  return <ProjectDetail project={projects.find((item) => item.slug === "giuseppe-porisini")!} />;
}
