export default function Footer() {
  return (
    <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} CricScore Pro. Built with React + Tailwind.
    </footer>
  );
}
