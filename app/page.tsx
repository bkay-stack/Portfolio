import { Intro } from "@/components/intro";
import { LoadingIntro } from "@/components/loading-intro";
import { PageTransition } from "@/components/page-transition";

export default function IntroPage() {
  return (
    <>
      <LoadingIntro />
      <PageTransition>
        <Intro />
      </PageTransition>
    </>
  );
}
