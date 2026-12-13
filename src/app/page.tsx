import { Handcrafted } from "@/components/sections/handcrafted";
import { Hero } from "@/components/sections/hero";
import { HomeFx } from "@/components/sections/home-fx";
import { Philosophy } from "@/components/sections/philosophy";
import { Plans } from "@/components/sections/plans";
import { Services } from "@/components/sections/services";
import { Stats } from "@/components/sections/stats";
import { Story } from "@/components/sections/story";
import { Careers, Faq, Founders, Process } from "@/components/sections/studio";
import { Work } from "@/components/sections/work";
import { faqLd, JsonLd, localBusinessLd } from "@/components/seo/json-ld";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Web & App Development Company in Chhatrapati Sambhajinagar | SS Code Hub",
  description: SITE.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[localBusinessLd(), faqLd()]} />
      <Hero />
      <Services />
      <Story />
      <Work />
      <Philosophy />
      <Founders />
      <Stats />
      <Process />
      <Plans />
      <Handcrafted />
      <Careers />
      <Faq />
      <HomeFx />
    </>
  );
}
