import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { Programs } from "@/components/Programs";
import { Clients } from "@/components/Clients";
import { Studio } from "@/components/Studio";
import { Figures } from "@/components/Figures";
import { TeamTeaser } from "@/components/TeamTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Programs />
      <Clients />
      <Studio />
      <Figures />
      <TeamTeaser />
    </>
  );
}
