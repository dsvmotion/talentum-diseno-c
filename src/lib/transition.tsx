import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useReducedMotion } from "@/lib/hooks";

type Phase = "idle" | "cover" | "reveal";
const Ctx = createContext<(to: string) => void>(() => {});
export const useGo = () => useContext(Ctx);

/** Page change: a graphite sheet covers the screen, the route swaps underneath, the sheet leaves upwards. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const loc = useLocation();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const busy = useRef(false);

  const go = useCallback(
    (to: string) => {
      const [path, hash] = to.split("#");
      const samePage = (path || loc.pathname) === loc.pathname;
      if (samePage || busy.current || reduced) {
        navigate(to);
        return;
      }
      busy.current = true;
      setPhase("cover");
      window.setTimeout(() => {
        navigate(path + (hash ? `#${hash}` : ""));
        window.scrollTo(0, 0);
        setPhase("reveal");
        window.setTimeout(() => {
          setPhase("idle");
          busy.current = false;
        }, 520);
      }, 460);
    },
    [navigate, loc.pathname, reduced],
  );

  useEffect(() => {
    if (loc.hash) {
      const el = document.getElementById(loc.hash.slice(1));
      if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }));
    } else if (phase === "idle") {
      window.scrollTo(0, 0);
    }
    // eslint-disable-next-line
  }, [loc.pathname, loc.hash]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <div className="wipe" data-phase={phase} aria-hidden="true">
        <svg width="56" height="56" viewBox="0 0 28 28">
          <path d="M14 2.6 25.4 14 14 25.4 2.6 14Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </div>
    </Ctx.Provider>
  );
}
