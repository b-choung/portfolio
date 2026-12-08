import Link from "next/link";
import WavyStarDoodle from "@/components/common/WavyStarDoodle";
import { personal } from "@/data/personal";

/** Quiet closing beat — same wavy+star graphic and signature line as About's
 * closing, just pointing back to the full project list instead of contact
 * links (those already live in NavBar / About, no need to repeat them). */
export default function ProjectClosing() {
  return (
    <div className="text-center pt-4">
      <WavyStarDoodle />
      <Link href="/#work" className="nav-link inline-block mt-6 text-sm text-muted-foreground">
        ← All projects
      </Link>
      <p className="italic text-sm text-muted-foreground mt-10">{personal.signature}</p>
    </div>
  );
}
