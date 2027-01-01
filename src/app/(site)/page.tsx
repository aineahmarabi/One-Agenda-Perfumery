import { Welcome, Closing } from "@/components/sections/Intro";
import { Hero } from "@/components/sections/Hero";
import { CategoryIndex } from "@/components/sections/CategoryIndex";
import { Shelf } from "@/components/sections/Shelf";

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <CategoryIndex />
      <Shelf />
      <Closing />
    </>
  );
}
