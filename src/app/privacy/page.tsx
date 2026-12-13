import { LegalPage } from "@/components/page/legal";
import { pageMeta } from "@/lib/meta";
import { legalDocs } from "@/lib/seo";

const doc = legalDocs.privacy;

export const metadata = pageMeta({ title: doc.title, description: doc.description, path: doc.path });

export default function Page() {
  return <LegalPage doc={doc} />;
}
