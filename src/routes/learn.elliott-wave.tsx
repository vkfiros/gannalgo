import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";

export const Route = createFileRoute("/learn/elliott-wave")({
  head: () => ({
    meta: [
      { title: "Elliott Wave Theory — GannAlgo" },
      { name: "description", content: "Coming soon: comprehensive Elliott Wave education." },
    ],
  }),
  component: () => (
    <ComingSoon
      titleTop="ELLIOTT WAVE"
      titleBottom="THEORY"
      blurb="We're building the most comprehensive Elliott Wave education platform. Stay tuned."
    />
  ),
});
