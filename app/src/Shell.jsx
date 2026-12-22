import React, { useState, useEffect } from "react";
export function Header() {
  const [open, setOpen] = useState(false);
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    window.dispatchEvent(new Event("docs-theme"));
    try {
      localStorage.setItem("ilmuchat-doc-theme", next);
    } catch {}
  }
  function skip(e) {
    e.preventDefault();
    setOpen(false);
    document.querySelector("main").focus();
  }
  useEffect(() => {
    document.body.toggleAttribute("data-menu-open", open);
    function close(e) {
      if (e.key === "Escape" || e.target.closest?.("#docs-nav a")) {
        setOpen(false);
        if (open)
          document
            .querySelector(".mobile-nav-toggle")
            .focus({ preventScroll: true });
      }
    }
    document.addEventListener("keydown", close);
    document.addEventListener("click", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("click", close);
    };
  }, [open]);
  return (
    <>
      <a href={"#content"} className={"skip-doc"} onClick={skip}>
        {"Skip to content"}
      </a>
      <header className={"site-header"}>
        <button
          className={"mobile-nav-toggle"}
          type={"button"}
          aria-expanded={open}
          aria-controls={"docs-nav"}
          aria-label={"Menu"}
          title={"Menu"}
          onClick={() => setOpen(!open)}
        >
          <span
            className={"header-glyph"}
            aria-hidden={"true"}
            style={{
              maskImage:
                'url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzMwMjJfMTY1NCkiPgo8cGF0aCBkPSJNMTYuNjY2MyAzLjQxNjY2QzE3LjA4MDYgMy40MTY2NiAxNy40MTYzIDMuNzUyNDQgMTcuNDE2MyA0LjE2NjY2QzE3LjQxNjMgNC41ODA4NyAxNy4wODA2IDQuOTE2NjYgMTYuNjY2MyA0LjkxNjY2SDMuMzMzMzRDMi45MTkxMiA0LjkxNjY2IDIuNTgzMzQgNC41ODA4NyAyLjU4MzM0IDQuMTY2NjZDMi41ODMzNCAzLjc1MjQ0IDIuOTE5MTIgMy40MTY2NiAzLjMzMzM0IDMuNDE2NjZIMTYuNjY2M1oiIGZpbGw9IiMxNzE3MTciLz4KPHBhdGggZD0iTTE2LjY2NjMgOS4yNUMxNy4wODA2IDkuMjUgMTcuNDE2MyA5LjU4NTc5IDE3LjQxNjMgMTBDMTcuNDE2MyAxMC40MTQyIDE3LjA4MDYgMTAuNzUgMTYuNjY2MyAxMC43NUgzLjMzMzM0QzIuOTE5MTIgMTAuNzUgMi41ODMzNCAxMC40MTQyIDIuNTgzMzQgMTBDMi41ODMzNCA5LjU4NTc5IDIuOTE5MTIgOS4yNSAzLjMzMzM0IDkuMjVIMTYuNjY2M1oiIGZpbGw9IiMxNzE3MTciLz4KPHBhdGggZD0iTTE2LjY2NjMgMTUuMDgzM0MxNy4wODA2IDE1LjA4MzMgMTcuNDE2MyAxNS40MTkxIDE3LjQxNjMgMTUuODMzM0MxNy40MTYzIDE2LjI0NzYgMTcuMDgwNiAxNi41ODMzIDE2LjY2NjMgMTYuNTgzM0gzLjMzMzM0QzIuOTE5MTIgMTYuNTgzMyAyLjU4MzM0IDE2LjI0NzYgMi41ODMzNCAxNS44MzMzQzIuNTgzMzQgMTUuNDE5MSAyLjkxOTEyIDE1LjA4MzMgMy4zMzMzNCAxNS4wODMzSDE2LjY2NjNaIiBmaWxsPSIjMTcxNzE3Ii8+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMzAyMl8xNjU0Ij4KPHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=")',
            }}
          />
        </button>
        <div className="header-brand"><span className="portfolio-brand">Design System by lucaswkh</span></div>
        <div className={"header-actions"}>
          <a
            className={"repo-button"}
            href={"https://github.com/lucaswkh/ilmuchat-design-system"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            aria-label={"View on GitHub"}
            title={"View on GitHub"}
          >
            <svg
              className={"header-glyph"}
              width={"20"}
              height={"20"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.7"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              aria-hidden={"true"}
            >
              <path
                d={
                  "M9 19c-4 1-4-2-6-2m12 5v-3.3c.1-1-.3-1.7-.8-2.2 2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.3 4.3 0 0 0-.1-3.3s-1-.3-3.4 1.3a12 12 0 0 0-6 0C6.5 3.6 5.5 4 5.5 4a4.3 4.3 0 0 0-.1 3.3A4.7 4.7 0 0 0 4 10.6c0 4.7 2.8 5.7 5.5 6-.5.5-.8 1.2-.8 2.1V22"
                }
              />
            </svg>
            <span className={"header-action-label"}>{"View on GitHub"}</span>
          </a>
          <button
            className={"theme-toggle"}
            type={"button"}
            aria-label={"Switch theme"}
            title={"Switch theme"}
            onClick={toggleTheme}
          >
            <span className={"mode-moon"}>
              <svg
                className={"header-glyph"}
                width={"20"}
                height={"20"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.7"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                aria-hidden={"true"}
              >
                <path
                  d={"M20.5 15.3A8.8 8.8 0 0 1 8.7 3.5a9 9 0 1 0 11.8 11.8Z"}
                />
              </svg>
            </span>
            <span className={"mode-sun"}>
              <svg
                className={"header-glyph"}
                width={"20"}
                height={"20"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.7"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                aria-hidden={"true"}
              >
                <circle cx={"12"} cy={"12"} r={"4"} />
                <path
                  d={
                    "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"
                  }
                />
              </svg>
            </span>
            <span className={"header-action-label"}>{"Switch theme"}</span>
          </button>
        </div>
      </header>
    </>
  );
}
export function Sidebar() {
  const [hash, setHash] = useState(location.hash || "#home");
  useEffect(() => {
    function navigate() {
      setHash(location.hash || "#home");
      requestAnimationFrame(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
    }
    navigate();
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    const links = [...document.querySelectorAll("#docs-nav a")];
    const current = links.find((x) => x.hash === hash) || links[0];
    document.title = current.textContent + " | Design System by lucaswkh";
  }, [hash]);
  return (
    <aside className={"sidebar"} id={"docs-sidebar"}>
      <nav id={"docs-nav"} aria-label={"Documentation"}>
        <section>
          <h2>{"Getting Started"}</h2>
          <a
            href={"#home"}
            aria-current={hash === "#home" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
          >
            <span className={"nav-label"}>{"Introduction"}</span>
          </a>
          <a
            href={"#principles"}
            aria-current={hash === "#principles" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
            title={"Design Principles"}
          >
            <span className={"nav-label"}>{"Design Principles"}</span>
          </a>
        </section>
        <section>
          <h2>{"Foundations"}</h2>
          <a
            href={"#colors"}
            aria-current={hash === "#colors" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
            title={"Colors"}
          >
            <span className={"nav-label"}>{"Colors"}</span>
          </a>
          <a
            href={"#typography"}
            aria-current={hash === "#typography" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
            title={"Typography"}
          >
            <span className={"nav-label"}>{"Typography"}</span>
          </a>
          <a
            href={"#spacing"}
            aria-current={hash === "#spacing" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
            title={"Spacing & Radii"}
          >
            <span className={"nav-label"}>{"Spacing & Radii"}</span>
          </a>
          <a
            href={"#naming"}
            aria-current={hash === "#naming" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
            title={"Naming Conventions"}
          >
            <span className={"nav-label"}>{"Naming Conventions"}</span>
          </a>
        </section>
        <section>
          <h2>{"Components"}</h2>
          <a
            href={"#button-actions"}
            aria-current={hash === "#button-actions" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
            title={"Icons, Buttons & Actions"}
          >
            <span className={"nav-label"}>{"Icons, Buttons & Actions"}</span>
          </a>
          <a
            href={"#cards"}
            aria-current={hash === "#cards" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
            title={"Cards & Tiles"}
          >
            <span className={"nav-label"}>{"Cards & Tiles"}</span>
          </a>
          <a
            href={"#modals-dialogs"}
            aria-current={hash === "#modals-dialogs" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
            title={"Modals & Dialogs"}
          >
            <span className={"nav-label"}>{"Modals & Dialogs"}</span>
          </a>
          <a
            href={"#toasts-notifications"}
            aria-current={hash === "#toasts-notifications" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
            title={"Toasts & Notifications"}
          >
            <span className={"nav-label"}>{"Toasts & Notifications"}</span>
          </a>
        </section>
        <section>
          <h2>{"AI Patterns"}</h2>
          <a
            href={"#conversation"}
            aria-current={hash === "#conversation" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
          >
            <span className={"nav-label"}>{"Conversation Flow"}</span>
          </a>
        </section>
        <section>
          <h2>{"Resources"}</h2>
          <a
            href={"#implementation"}
            aria-current={hash === "#implementation" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
          >
            <span className={"nav-label"}>{"React Guide"}</span>
          </a>
          <a
            href={"#accessibility"}
            aria-current={hash === "#accessibility" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
          >
            <span className={"nav-label"}>{"Accessibility"}</span>
          </a>
          <a
            href={"#changes"}
            aria-current={hash === "#changes" ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
          >
            <span className={"nav-label"}>{"Changelog"}</span>
          </a>
        </section>
      </nav>
    </aside>
  );
}
export function Footer() {
  return (
    <>
      <footer className={"site-footer"}>
        {"Design System built by "}
        <strong>{"Lucas Wong"}</strong>
      </footer>
      <p id={"copy-status"} className={"copy-feedback"} role={"status"} />
    </>
  );
}
