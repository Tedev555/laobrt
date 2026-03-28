import { getSystemInfo } from "@/lib/api";
import { SystemInfo } from "@/lib/types";
import AboutContent from "@/components/about-content";

export default async function AboutPage() {
  let info: SystemInfo | null = null;
  let error = false;

  try {
    info = await getSystemInfo();
  } catch {
    error = true;
  }

  return <AboutContent info={info} error={error} />;
}
