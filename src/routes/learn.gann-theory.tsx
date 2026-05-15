import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/ComingSoon";

export const Route = createFileRoute("/learn/gann-theory")({
  head: () => ({
    meta: [
      { title: "Gann Theory Academy — GannAlgo" },
      { name: "description", content: "Coming soon: the most comprehensive Gann trading education platform." },
    ],
  }),
  component: () => (
    <ComingSoon
      titleTop="GANN THEORY"
      titleBottom="ACADEMY"
      blurb="We're building the most comprehensive Gann trading education platform. Stay tuned."
    />
  ),
});
