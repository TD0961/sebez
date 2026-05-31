import { MainLayout } from "@/components/layout/MainLayout";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { TechStack } from "@/components/sections/TechStack";
import { Process } from "@/components/sections/Process";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Services />
      <WorkShowcase />
      <TechStack />
      <Process />
      <Clients />
      <Contact />
    </MainLayout>
  );
}
