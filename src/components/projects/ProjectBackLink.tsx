"use client";

import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

/** Returns to wherever the visitor came from (history back + view transition
 * when supported), labeled to match the approved reference exactly. */
export default function ProjectBackLink() {
  const router = useRouter();

  const handleClick = () => {
    if (typeof document !== "undefined" && "startViewTransition" in document) {
      (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(
        () => router.back()
      );
    } else {
      router.back();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="nav-link inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ink transition-colors"
    >
      <FiArrowLeft size={14} aria-hidden="true" />
      Back to work
    </button>
  );
}
