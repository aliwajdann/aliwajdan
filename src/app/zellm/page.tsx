import { permanentRedirect } from "next/navigation";
import { zellm } from "@/app/lib/projects.mjs";

export default function LegacyZellmPage() {
  permanentRedirect(zellm.caseStudy);
}
