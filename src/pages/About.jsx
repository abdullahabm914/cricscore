export default function About() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-4">About CricScore Pro</h1>
      <p className="text-muted-foreground leading-relaxed">
        CricScore Pro is a modern cricket scoring application built with React and Tailwind CSS.
        Track live matches, score ball-by-ball, and review fixtures — all with a clean, dark, mobile-friendly UI.
      </p>
      <ul className="mt-6 space-y-2 text-sm">
        <li>• Ball-by-ball scoring with runs, extras, wickets</li>
        <li>• Auto strike rotation and over end handling</li>
        <li>• CRR / RRR, partnership, last 6 balls</li>
        <li>• Two innings, target chase and result</li>
        <li>• Local Storage persistence</li>
      </ul>
    </div>
  );
}
