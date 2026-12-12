import { Mockups } from "@/components/AppTour";
export const metadata = { title: "App concepts · FeatherBound", robots: { index: false, follow: false } };
export default function AppPreview() {
  return (
    <main className="guide-home concept">
      <div className="kicker">FeatherBound · iOS design study</div>
      <h1>
        Spot, collect &amp; <em>share.</em>
      </h1>
      <p>
        Try confirming the Blue Jay, searching your guide or switching tabs. All sightings and scores are
        examples.
      </p>
      <Mockups />
    </main>
  );
}
