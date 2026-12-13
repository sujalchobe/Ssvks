import { InternPortal } from "@/components/sections/intern-portal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Intern Portal",
  description: "Sign in with your email and application ID to track your SS Code Hub application.",
  path: "/intern",
  noindex: true,
});

export default function InternPage() {
  return <InternPortal />;
}
