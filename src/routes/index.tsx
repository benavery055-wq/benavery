
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { Projects } from "@/components/portfolio/Projects";
import { Resume } from "@/components/portfolio/Resume";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Guestbook, guestbookQuery } from "@/components/portfolio/Guestbook";
import { Booking } from "@/components/portfolio/Booking";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { VoiceAgent } from "@/components/portfolio/VoiceAgent";
import { ToyboxProvider } from "@/components/portfolio/toybox";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      {
        rel: "icon",
        type: "image/png",
        href: "/favicon.png",
      },
    ],
    meta: [
      { title: "Ben Avery — Designer, developer & maker" },
      {
        name: "description",
        content:
          "Ben Avery's playful portfolio: apps, brands, experiments and writing. Talk to his AI twin or book a chat.",
      },
      {
        property: "og:title",
        content: "Ben Avery — Designer, developer & maker",
      },
      {
        property: "og:description",
        content: "Apps, brands, experiments and writing from Ben Avery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),

  loader: ({ context }) =>
    context.queryClient.ensureQueryData(guestbookQuery),

  errorComponent: () => (
    <p className="p-10 text-center font-bold">
      This page didn't load. Please refresh.
    </p>
  ),

  notFoundComponent: () => (
    <p className="p-10 text-center font-bold">
      Not found.
    </p>
  ),

  component: Index,
});

function Index() {
  const [agentOpen, setAgentOpen] = useState(false);

  return (
    <ToyboxProvider>
      <Nav />

      <main>
        <Hero onTalk={() => setAgentOpen(true)} />
        <Marquee />
        <Projects />
        <Resume />
        <Testimonials />
        <Guestbook />
        <Booking />
        <Contact />
      </main>

      <Footer />

      <VoiceAgent
        open={agentOpen}
        setOpen={setAgentOpen}
      />
    </ToyboxProvider>
  );
}
