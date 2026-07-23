import { ProjectDetail } from "../../components";
import { projects } from "../../site-data";

export default function BankubePage() {
  return <ProjectDetail project={projects.find((item) => item.slug === "bankube")!} />;
}
