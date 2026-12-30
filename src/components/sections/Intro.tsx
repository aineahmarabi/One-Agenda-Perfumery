import { Reveal } from "@/components/ui/Reveal";

const paragraphs = [
  "Welcome to the world of One Agenda Fragrances, where the art of perfumery meets contemporary sophistication.",
  "We bring together the captivating world of legendary fragrances, the richness of traditional Arabian perfumery and the creativity of modern fragrance houses to offer an exciting collection of perfumes, colognes and personal fragrance essentials.",
  "From the mysterious warmth of Oud to the refreshing elegance of contemporary citrus, from timeless floral compositions to bold, modern woody notes, our collections celebrate the diversity of fragrance and the individuality of those who wear them.",
  "Whether you are searching for an everyday signature scent, an unforgettable evening fragrance, a thoughtful gift or something truly distinctive, we invite you to explore a world of captivating possibilities.",
];

export function Masthead() {
  return (
    <section className="px-4 py-12 text-center sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-[0.3em]">One Agenda Global Market · Fragrances &amp; Personal Luxury</p>
        <h1 className="mt-6 text-4xl font-extralight tracking-tighter sm:text-6xl">Discover Your Signature. Define Your Presence.</h1>
        <p className="mt-6 text-sm uppercase tracking-widest text-muted-foreground">Timeless Elegance. Contemporary Expression. Unforgettable Impressions.</p>
      </Reveal>
    </section>
  );
}

export function Welcome() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl space-y-6">
        <Reveal><p className="text-2xl font-light leading-relaxed sm:text-3xl">Some fragrances introduce you. Others announce your presence. And a rare few become part of your identity.</p></Reveal>
        {paragraphs.map((p) => <Reveal key={p}><p className="text-lg leading-relaxed text-muted-foreground">{p}</p></Reveal>)}
        <Reveal><p className="text-sm uppercase tracking-widest">One Agenda. One World. One Fragrance Experience.</p></Reveal>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="bg-foreground px-4 py-16 text-center text-background sm:px-6 lg:px-8 lg:py-24">
      <Reveal className="mx-auto max-w-3xl space-y-6">
        <h2 className="text-4xl font-extralight sm:text-6xl">Wear the Moment. Own the Impression.</h2>
        <p className="leading-relaxed text-background/70">A fragrance is invisible, yet its impression can be unforgettable.</p>
        <p className="leading-relaxed text-background/70">It can evoke memories, express confidence, capture a mood and become a signature that people remember long after you have left the room.</p>
        <p className="leading-relaxed text-background/70">From the enduring elegance of legendary fragrances to the bold creativity of contemporary perfumery, from the captivating richness of Oud to the freshness of modern compositions, discover a fragrance that tells your story.</p>
        <p className="pt-8 text-sm uppercase tracking-[0.3em]">One Agenda Fragrances</p>
        <p className="text-sm">Timeless Elegance. Contemporary Expression. Unforgettable Impressions.</p>
        <p className="text-sm">One Agenda. One World. One Market.</p>
      </Reveal>
    </section>
  );
}
