import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Problem from "./components/problem";
import HowItWorks from "./components/how-it-works";
import Subjects from "./components/subjects";
import ForParents from "./components/for-parents";
import Stats from "./components/stats";
import CTAFooter from "./components/cta-footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <Subjects />
      <ForParents />
      <Stats />
      <CTAFooter />
    </>
  );
}
