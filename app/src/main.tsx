import React from "react";import {flushSync} from "react-dom";
import { createRoot } from "react-dom/client";

import { Header, Sidebar, Footer } from "./Shell";
import { Pages } from "./Pages";

import { DialogProvider } from "./Dialogs";
import "./styles.css";
function App() {
  return (
    <>
      <Header />
      <Sidebar />
      <DialogProvider>
        <Pages />
      </DialogProvider>
      <Footer />
      <ScrollRuler />
    </>
  );
}
const mount = document.getElementById("root")!;
document.body.className = "docs";
mount.style.display = "contents";
flushSync(()=>createRoot(mount).render(<App />));

function ScrollRuler() {
  const [marks, setMarks] = React.useState({ count: 0, active: 0 });
  React.useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - innerHeight;
      const count =
        max <= 1
          ? 0
          : Math.min(
              Math.max(2, Math.floor((innerHeight * 0.36) / 7)),
              Math.ceil(max / Math.max(100, innerHeight / 3)) + 1,
            );
      const active = max > 0 ? Math.round((scrollY / max) * (count - 1)) : 0;
      setMarks((prev) =>
        prev.count === count && prev.active === active
          ? prev
          : { count, active },
      );
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.querySelector("main")!);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div className="scroll-ruler" aria-hidden hidden={!marks.count}>
      {Array.from({ length: marks.count }, (_, i) => (
        <i key={i} className={i === marks.active ? "current" : ""} />
      ))}
    </div>
  );
}

