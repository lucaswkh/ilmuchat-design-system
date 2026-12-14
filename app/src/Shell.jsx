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
      if (e.key === "Escape" || e.target.closest?.("#docs-nav a,.brand-logo")) {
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
        <div className={"header-brand"}>
          <a
            className={"brand-logo"}
            aria-label={"ILMUchat home"}
            href={"#home"}
          >
            <img
              className={"brand-wide"}
              src={
                "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTMwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBjbGlwLXBhdGg9InVybCgjY2xpcDBfNDc1NV85MDMpIj4KPHBhdGggZD0iTTMyLjExMjMgMjIuMDEzOUwzMS43ODY5IDIwLjU4MjFMMzEuNzQzNiAyMC4zOTQxTDI2LjEzMjIgMTkuNjg1NEwzMS4zMTY5IDE4LjUwNjhMMzAuOTkxNSAxNy4wNzVMMzAuOTQ4MSAxNi44ODdMMjYuNTczMyAxNi4zMzc1TDI4Ljc3MTYgMTEuNzgxOUwyNy40NDgzIDExLjE0NTVMMjcuMjc0NyAxMS4wNTg4TDIzLjIyNTMgMTUuMDA2OUwyNS41MzIgMTAuMjE5OUwyNS4zNTg1IDEwLjEzMzJMMjQuNjY0MyA5LjgwMDU0TDI0LjIwODggOS41ODM2MUwyNC4wMzUyIDkuNDk2ODRMMjAuODc1MiAxMi41NzczTDE4LjY3NyA4TDE4LjUwMzQgOC4wODY3N0wxNy4xODAxIDguNzIzMTFMMTcuNzM2OSAxNC4zNDg5TDE1LjQzNzQgOS41NjE5MkwxNS4yNjM5IDkuNjQ4NjlMMTMuOTQwNiAxMC4yODVMMTQuMzc0NSAxNC42NzQzTDkuNDQyODYgMTMuNTQ2Mkw5LjM5OTQ4IDEzLjczNDNMOS4xMzkxNiAxNC44Njk1TDkuMTE3NDYgMTQuOTcwOEw5LjA3NDA4IDE1LjE1ODhMMTMuODE3NyAxOC4yMzJMOC42NDAyMSAxNy4wNDYxTDguNTk2ODMgMTcuMjM0MUw4LjMxNDgxIDE4LjQ3NzlIOC4zMDAzNUw4LjI1Njk2IDE4LjY2NTlMMTEuOTU5MyAyMS4wNjY2TDguMDAzODggMjQuMjE5M0w4LjEyNjggMjQuMzcxMkw4LjM4NzEyIDI0LjcwMzhMOS4wMzc5MiAyNS41MjA5TDE0LjM5NjIgMjMuNzI3NkwxMC4yMzgzIDI3LjAzOTVMMTEuMTU2NiAyOC4xODkyTDExLjI3OTYgMjguMzQxMUwxNS40NjY0IDI2LjkzODJWMzJIMTUuNjYxNkgxNS44OTNIMTYuOTM0M0gxNy4xMjk1TDE5LjA2NzQgMjYuNjg1MVYzMkgxOS4yNTU1SDE5Ljg0ODRIMjAuNTI4MUgyMC43MjM0TDIyLjIzNDcgMjcuODU2NkwyNi4xOTAxIDMxLjAxNjZMMjYuMzEzIDMwLjg2NDdMMjYuNDQzMiAzMC42OTg0TDI3LjEwODQgMjkuODY2OEwyNy4yMzE0IDI5LjcxNUwyNC4yODgzIDI0Ljg4NDZMMjguNDM4OSAyOC4yMDM3TDI4LjU2MTkgMjguMDUxOEwyOS4zNTczIDI3LjA1MzlMMjkuNDgwMiAyNi45MDIxTDI3LjE4MDcgMjMuMTM0N0wzMi4xMTIzIDIyLjAxMzlaTTI3LjU3ODQgMTcuODQ4OEwyNS42MTg4IDE4LjI5NzFMMjUuOTM3IDE3LjY0NjNMMjcuNTc4NCAxNy44NTZWMTcuODQ4OFpNMjUuOTIyNSAxNC4yODM4TDI1LjAzMzEgMTYuMTM1TDI0LjE0MzcgMTYuMDE5M0wyNS45Mjk4IDE0LjI4MzhIMjUuOTIyNVpNMjIuNjgzIDEyLjcxNDdMMjEuODA4IDE0LjUyMjRMMjEuNDk3MSAxMy44NzE2TDIyLjY4MyAxMi43MTQ3Wk0xOS43NTQ0IDEzLjY0MDNMMTkuMTEwOCAxNC4yNjk0TDE4Ljg2NSAxMS43ODkxTDE5Ljc1NDQgMTMuNjQwM1pNMTYuNDkzMiAxNS4xNTg4TDE1Ljc4NDUgMTQuOTk5N0wxNS42MTgyIDEzLjM1MUwxNi40ODU5IDE1LjE1ODhIMTYuNDkzMlpNMTIuNTE2MSAxNS43NTE3TDE0LjUxOTEgMTYuMjA3M0wxNC42MDU5IDE3LjEwMzlMMTIuNTE2MSAxNS43NTE3Wk0xMS43MTM0IDE5LjI2NkwxMy42NzMxIDE5LjcxNDRMMTMuMTA5IDIwLjE2MjdMMTEuNzIwNyAxOS4yNjZIMTEuNzEzNFpNMTEuNjU1NiAyMy4xOTI1TDEzLjI2MDkgMjEuOTEyNkwxNC4wMTI5IDIyLjQwNDNMMTEuNjQ4MyAyMy4xOTI1SDExLjY1NTZaTTEzLjg5NzIgMjYuMDA1NEwxNS40NjY0IDI0Ljc1NDRWMjUuNDc3NkwxMy44OTcyIDI2LjAwNTRaTTE2LjkzNDMgMjguNTAwMlYyNi40NDY1TDE3Ljc4NzUgMjYuMTY0NUwxNi45MzQzIDI4LjUwNzRWMjguNTAwMlpNMjAuNTM1NCAyOC41MDc0VjI2LjQ5NzFMMjEuMTA2NiAyNi45NTI3TDIwLjUzNTQgMjguNTA3NFpNMjEuNjM0NSAyNS40OTJMMjAuNTM1NCAyNC42MTcxTDE5Ljk3ODYgMjQuMTc2TDE5Ljc5NzggMjQuMDMxM0wxOS4wNjAyIDI0LjI3NzJMMTguMzg3NyAyNC41MDE0TDE2LjkzNDMgMjQuOTg1OFYyMy41ODNWMjIuODc0NFYyMi42NDNMMTYuMjgzNSAyMi4yMjM2TDE1LjY4MzMgMjEuODQwM0wxNC4zOTYyIDIxLjAwODdMMTUuNDk1MyAyMC4xMzM4TDE2LjA1MjEgMTkuNjkyN0wxNi4yMzI5IDE5LjU0ODFMMTYuMTUzMyAxOC43NzQzTDE2LjA4MSAxOC4wNjU3TDE1LjkyOTIgMTYuNTM5OUwxNy4yOTU4IDE2Ljg1MDlMMTcuOTkgMTcuMDA5OUwxOC4yMTQyIDE3LjA2MDZMMTguNzcxIDE2LjUxODJMMTkuMjc3MiAxNi4wMTkzTDIwLjM3NjMgMTQuOTQ5MUwyMC45ODM3IDE2LjIxNDVMMjEuMjg3NCAxNi44NTA5TDIxLjM4ODYgMTcuMDYwNkwyMi4xNTUxIDE3LjE1NDZMMjIuODYzOCAxNy4yNDEzTDI0LjM4OTUgMTcuNDM2NkwyMy43ODIxIDE4LjcwMkwyMy40NzEyIDE5LjMzODRMMjMuMzY5OSAxOS41NDgxTDIzLjc3NDkgMjAuMjA2MUwyNC4xNDM3IDIwLjgxMzVMMjQuOTQ2MyAyMi4xMjIzTDIzLjU3OTcgMjIuNDMzM0wyMi44ODU1IDIyLjU5MjNMMjIuNjYxMyAyMi42NDNMMjIuMzkzOCAyMy4zNzMzTDIyLjE0NzkgMjQuMDM4NkwyMS42MiAyNS40ODQ4TDIxLjYzNDUgMjUuNDkyWk0yNC4zNzUxIDI3LjY4M0wyMi43Njk4IDI2LjQwMzFMMjMuMDgwNyAyNS41NTcxTDI0LjM3NTEgMjcuNjgzWk0yNS4wNTQ4IDIzLjYxOTJMMjUuNzYzNCAyMy40NjAxTDI2LjYyMzkgMjQuODc3NEwyNS4wNTQ4IDIzLjYyNjRWMjMuNjE5MlpNMjUuOTA4MSAyMS4wNDQ5TDI4LjM4MTEgMjEuMzU1OEwyNi4zNzgxIDIxLjgxMTRMMjUuOTA4MSAyMS4wNDQ5WiIgZmlsbD0iIzE3MTcxNyIvPgo8cGF0aCBkPSJNODQuNTc0NyAyNC44MDUzQzgzLjkxNjcgMjUuMTAxOCA4My4yMTUyIDI1LjI0NjQgODIuNDYzMiAyNS4yNDY0QzgxLjY1MzMgMjUuMjQ2NCA4MC45Mzc0IDI1LjA3MjggODAuMzA4MyAyNC43MjU3Qzc5LjY3OTIgMjQuMzc4NiA3OS4yMDIgMjMuOTA4NiA3OC44NjIxIDIzLjMxNTdDNzguNTIyMyAyMi43MjI3IDc4LjM1NTkgMjIuMDUwMiA3OC4zNTU5IDIxLjMxOTlDNzguMzU1OSAyMC41ODk1IDc4LjUyOTUgMTkuOTM4NyA3OC44NzY2IDE5LjMzMTNDNzkuMjIzNyAxOC43MzEyIDc5LjcwMDkgMTguMjUzOSA4MC4zMDgzIDE3LjkwNjhDODAuOTE1OCAxNy41NTk3IDgxLjYwOTkgMTcuMzg2MiA4Mi4zNzY0IDE3LjM4NjJDODMuMTQyOSAxNy4zODYyIDgzLjg4NzcgMTcuNTQ1MyA4NC41NzQ3IDE3Ljg2MzRDODUuMjYxNiAxOC4xODE2IDg1Ljg0MDEgMTguNjA4MiA4Ni4zMTAyIDE5LjE1NzhIODYuNDgzN1YxNi44OEM4Ni4wNTcxIDE2LjQ5NjcgODUuNTAwMyAxNi4xODU4IDg0LjgwNjEgMTUuOTRDODQuMTExOSAxNS42OTQxIDgzLjMwOTIgMTUuNTc4NCA4Mi4zOTgxIDE1LjU3ODRDODEuMjkxOCAxNS41Nzg0IDgwLjI5MzkgMTUuODMxNSA3OS4zOTcyIDE2LjMzNzdDNzguNTAwNiAxNi44NDM4IDc3Ljc5MTkgMTcuNTM4IDc3LjI3ODUgMTguNDEzQzc2Ljc2NTEgMTkuMjg4IDc2LjUwNDggMjAuMjU2OSA3Ni41MDQ4IDIxLjMxOTlDNzYuNTA0OCAyMi4zODI5IDc2Ljc2NTEgMjMuMzQ0NiA3Ny4yNzg1IDI0LjIyNjhDNzcuNzkxOSAyNS4xMDE4IDc4LjUwNzggMjUuNzk1OSA3OS40MTg5IDI2LjMwMjFDODAuMzMgMjYuODA4MyA4MS4zNTY5IDI3LjA2MTQgODIuNDg0OSAyNy4wNjE0QzgzLjMyMzcgMjcuMDYxNCA4NC4wOTc0IDI2LjkzMTIgODQuODEzMyAyNi42NzgxQzg1LjUyOTIgMjYuNDE3OCA4Ni4xMTQ5IDI2LjA3NzkgODYuNTcwNSAyNS42NTEzVjIzLjQwMjRIODYuMzk2OUM4NS44NDAxIDI0LjA1MzIgODUuMjMyNyAyNC41MjMzIDg0LjU3NDcgMjQuODEyNVYyNC44MDUzWiIgZmlsbD0iIzE3MTcxNyIvPgo8cGF0aCBkPSJNOTQuMzk0NSAxNS41NzgzQzkzLjQ4MzQgMTUuNTc4MyA5Mi42ODA3IDE1Ljc4OCA5MS45ODY1IDE2LjE5MjlDOTEuNDM3IDE2LjUxODMgOTAuOTk1OSAxNi45NTk0IDkwLjY0MTYgMTcuNTAxOFYxMi45Mzg5SDg4Ljc5MDRWMjYuODY2SDkwLjY0MTZWMjEuMzYzMkM5MC42NDE2IDIwLjUzODggOTAuNzkzNCAxOS44MzAyIDkxLjEwNDQgMTkuMjNDOTEuNDE1MyAxOC42MzcgOTEuODM0NyAxOC4xNzQyIDkyLjM3NyAxNy44NjMzQzkyLjkxMjEgMTcuNTQ1MSA5My41MTIzIDE3LjM4NjEgOTQuMTc3NiAxNy4zODYxQzk1LjA3NDIgMTcuMzg2MSA5NS43Njg0IDE3LjY2MDggOTYuMjY3NCAxOC4yMDMyQzk2Ljc2NjMgMTguNzQ1NSA5Ny4wMDQ5IDE5LjUzMzcgOTcuMDA0OSAyMC41Njc3VjI2Ljg2Nkg5OC44NTYxVjIwLjYxMTFDOTguODU2MSAxOS4wNjM3IDk4LjQ1MTEgMTcuODQxNiA5Ny42NTU3IDE2LjkzNzdDOTYuODUzMSAxNi4wMzM4IDk1Ljc2ODQgMTUuNTc4MyA5NC40MDE3IDE1LjU3ODNIOTQuMzk0NVoiIGZpbGw9IiMxNzE3MTciLz4KPHBhdGggZD0iTTExMC43MjkgMTcuNDcyOUMxMTAuMzUzIDE3LjAwMjggMTA5LjkwNSAxNi42MDUxIDEwOS4zNyAxNi4zMDE0QzEwOC41MzggMTUuODI0MiAxMDcuNTY5IDE1LjU4NTUgMTA2LjQ3IDE1LjU4NTVDMTA1LjQ3MiAxNS41ODU1IDEwNC41NCAxNS44NDU5IDEwMy42NzkgMTYuMzU5M0MxMDIuODE5IDE2Ljg3MjcgMTAyLjEzMiAxNy41NzQxIDEwMS42MTggMTguNDU2M0MxMDEuMTA1IDE5LjMzODUgMTAwLjg0NSAyMC4yOTMgMTAwLjg0NSAyMS4zMjdDMTAwLjg0NSAyMi4zNjExIDEwMS4xMDUgMjMuMzE1NiAxMDEuNjE4IDI0LjE5NzhDMTAyLjEzMiAyNS4wOCAxMDIuODE5IDI1Ljc4MTQgMTAzLjY3OSAyNi4yOTQ4QzEwNC41NCAyNi44MDgyIDEwNS40NzIgMjcuMDY4NSAxMDYuNDcgMjcuMDY4NUMxMDcuNTc3IDI3LjA2ODUgMTA4LjUzOCAyNi44Mjk5IDEwOS4zNyAyNi4zNTI2QzEwOS45MDUgMjYuMDQ4OSAxMTAuMzUzIDI1LjY1MTIgMTEwLjcyOSAyNS4xODEyVjI2Ljg3MzNIMTEyLjU4MVYxNS44MDk3SDExMC43MjlWMTcuNDgwMVYxNy40NzI5Wk0xMTAuMjAyIDIzLjMwODNDMTA5Ljg0NyAyMy45MTU4IDEwOS4zNTYgMjQuMzg1OCAxMDguNzM0IDI0LjczMjlDMTA4LjEwNSAyNS4wOCAxMDcuMzk2IDI1LjI1MzUgMTA2LjYgMjUuMjUzNUMxMDUuODc3IDI1LjI1MzUgMTA1LjIxOSAyNS4wOCAxMDQuNjI2IDI0LjcyNTZDMTA0LjAzMyAyNC4zNzEzIDEwMy41NTYgMjMuODk0MSAxMDMuMjE2IDIzLjMwMTFDMTAyLjg2OSAyMi43MDgyIDEwMi42OTYgMjIuMDQyOSAxMDIuNjk2IDIxLjMyN0MxMDIuNjk2IDIwLjYxMTIgMTAyLjg2OSAxOS45NDU5IDEwMy4yMTYgMTkuMzUyOUMxMDMuNTYzIDE4Ljc2IDEwNC4wMzMgMTguMjgyNyAxMDQuNjI2IDE3LjkyODRDMTA1LjIxOSAxNy41NzQxIDEwNS44NzcgMTcuNDAwNSAxMDYuNiAxNy40MDA1QzEwNy4zOTYgMTcuNDAwNSAxMDguMTA1IDE3LjU3NDEgMTA4LjczNCAxNy45MjEyQzEwOS4zNjMgMTguMjY4MyAxMDkuODQ3IDE4LjczODMgMTEwLjIwMiAxOS4zNDU3QzExMC41NTYgMTkuOTUzMSAxMTAuNzI5IDIwLjYxMTIgMTEwLjcyOSAyMS4zMzQzQzExMC43MjkgMjIuMDU3NCAxMTAuNTU2IDIyLjcxNTQgMTEwLjIwMiAyMy4zMjI4VjIzLjMwODNaIiBmaWxsPSIjMTcxNzE3Ii8+CjxwYXRoIGQ9Ik0xMjEuMjcyIDE3LjYxMDNWMTUuODAyNUgxMTcuMjk1VjEyLjk0NjJMMTE1LjQ0NCAxMy4xNDE0VjE1LjgwMjVIMTE0LjMwMlYxNy42MTAzSDExNS40NDRWMjIuODQ1NkMxMTUuNDQ0IDI0LjE4MzMgMTE1Ljc5OCAyNS4yMjQ2IDExNi41MTQgMjUuOTYyMkMxMTcuMjMgMjYuNjk5NyAxMTguMjE0IDI3LjA2ODUgMTE5LjQ2NSAyNy4wNjg1QzEyMC4xMTUgMjcuMDY4NSAxMjAuNzE2IDI3LjAzOTYgMTIxLjI3MiAyNi45ODE4VjI1LjI2MDhIMTE5LjQ2NUMxMTguNzg1IDI1LjI2MDggMTE4LjI1NyAyNS4wNTEgMTE3Ljg3NCAyNC42MTcyQzExNy40OSAyNC4xOTA1IDExNy4zMDIgMjMuNjA0OCAxMTcuMzAyIDIyLjg1MjhWMTcuNjE3NUgxMjEuMjhMMTIxLjI3MiAxNy42MTAzWiIgZmlsbD0iIzE3MTcxNyIvPgo8cGF0aCBkPSJNMzguODQ1MSAxMy4xMzQySDM2LjY5MDNWMjYuODU4OEgzOC44NDUxVjEzLjEzNDJaIiBmaWxsPSIjMTcxNzE3Ii8+CjxwYXRoIGQ9Ik03Mi4yOTU5IDI0LjcxMTFINjYuODcyNlYxMy4xMzQxSDY0LjcxMDVWMjQuNzExMVYyNi44NjZINjYuODcyNkg3Mi4yOTU5SDczLjY2OThMNzQuNDUwOCAyNC43MTExVjEzLjEzNDFINzIuMjk1OVYyNC43MTExWiIgZmlsbD0iIzE3MTcxNyIvPgo8cGF0aCBkPSJNNjAuMjcwOCAxMy4xMzQxSDU5Ljk4MTZMNTcuMTM5OCAyMC45MzY1VjEzLjEzNDFINTYuODUwNUg1NC45ODQ5SDU0LjY5NTdMNTAuNDIyMSAyNC44ODQ3SDQzLjIyNzFWMTMuMTM0MUg0MS4wMDcyVjI2Ljg2Nkg1MS44NTM4TDUxLjk3NjggMjYuNTMzM0w1Mi41NzcgMjQuODg0N0w1NC45ODQ5IDE4LjI3NTRWMjYuODY2SDU3LjEzOThMNjAuMjcwOCAxOC4yNzU0VjI2Ljg2Nkg2Mi40MjU3VjEzLjEzNDFINjIuMTM2NUg2MC4yNzA4WiIgZmlsbD0iIzE3MTcxNyIvPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzQ3NTVfOTAzIj4KPHJlY3Qgd2lkdGg9IjExMy4yNjgiIGhlaWdodD0iMjQiIGZpbGw9IndoaXRlIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4LjAwMzg4IDgpIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+"
              }
              width={"130"}
              height={"40"}
              alt={"ILMUchat home"}
            />
            <img
              className={"brand-mark"}
              src={
                "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTMyLjEwODUgMjIuMDEzOUwzMS43ODMxIDIwLjU4MjFMMzEuNzM5NyAyMC4zOTQxTDI2LjEyODQgMTkuNjg1NEwzMS4zMTMgMTguNTA2OEwzMC45ODc2IDE3LjA3NUwzMC45NDQzIDE2Ljg4N0wyNi41Njk0IDE2LjMzNzVMMjguNzY3NyAxMS43ODE5TDI3LjQ0NDQgMTEuMTQ1NUwyNy4yNzA5IDExLjA1ODhMMjMuMjIxNSAxNS4wMDY5TDI1LjUyODIgMTAuMjE5OUwyNS4zNTQ2IDEwLjEzMzJMMjQuNjYwNCA5LjgwMDU0TDI0LjIwNDkgOS41ODM2MUwyNC4wMzEzIDkuNDk2ODRMMjAuODcxMyAxMi41NzczTDE4LjY3MzEgOEwxOC40OTk1IDguMDg2NzdMMTcuMTc2MyA4LjcyMzExTDE3LjczMzEgMTQuMzQ4OUwxNS40MzM2IDkuNTYxOTJMMTUuMjYgOS42NDg2OUwxMy45MzY3IDEwLjI4NUwxNC4zNzA2IDE0LjY3NDNMOS40Mzg5OSAxMy41NDYyTDkuMzk1NiAxMy43MzQzTDkuMTM1MjggMTQuODY5NUw5LjExMzU5IDE0Ljk3MDhMOS4wNzAyIDE1LjE1ODhMMTMuODEzOCAxOC4yMzJMOC42MzYzNCAxNy4wNDYxTDguNTkyOTUgMTcuMjM0MUw4LjMxMDk0IDE4LjQ3NzlIOC4yOTY0N0w4LjI1MzA5IDE4LjY2NTlMMTEuOTU1NCAyMS4wNjY2TDggMjQuMjE5M0w4LjEyMjkzIDI0LjM3MTJMOC4zODMyNSAyNC43MDM4TDkuMDM0MDUgMjUuNTIwOUwxNC4zOTIzIDIzLjcyNzZMMTAuMjM0NCAyNy4wMzk1TDExLjE1MjggMjguMTg5MkwxMS4yNzU3IDI4LjM0MTFMMTUuNDYyNSAyNi45MzgyVjMySDE1LjY1NzdIMTUuODg5MUgxNi45MzA0SDE3LjEyNTZMMTkuMDYzNiAyNi42ODUxVjMySDE5LjI1MTZIMTkuODQ0NUgyMC41MjQzSDIwLjcxOTVMMjIuMjMwOCAyNy44NTY2TDI2LjE4NjIgMzEuMDE2NkwyNi4zMDkxIDMwLjg2NDdMMjYuNDM5MyAzMC42OTg0TDI3LjEwNDUgMjkuODY2OEwyNy4yMjc1IDI5LjcxNUwyNC4yODQ0IDI0Ljg4NDZMMjguNDM1MSAyOC4yMDM3TDI4LjU1OCAyOC4wNTE4TDI5LjM1MzQgMjcuMDUzOUwyOS40NzYzIDI2LjkwMjFMMjcuMTc2OSAyMy4xMzQ3TDMyLjEwODUgMjIuMDEzOVpNMjcuNTc0NiAxNy44NDg4TDI1LjYxNDkgMTguMjk3MUwyNS45MzMxIDE3LjY0NjNMMjcuNTc0NiAxNy44NTZWMTcuODQ4OFpNMjUuOTE4NiAxNC4yODM4TDI1LjAyOTIgMTYuMTM1TDI0LjEzOTggMTYuMDE5M0wyNS45MjU5IDE0LjI4MzhIMjUuOTE4NlpNMjIuNjc5MSAxMi43MTQ3TDIxLjgwNDIgMTQuNTIyNEwyMS40OTMyIDEzLjg3MTZMMjIuNjc5MSAxMi43MTQ3Wk0xOS43NTA1IDEzLjY0MDNMMTkuMTA3IDE0LjI2OTRMMTguODYxMSAxMS43ODkxTDE5Ljc1MDUgMTMuNjQwM1pNMTYuNDg5MyAxNS4xNTg4TDE1Ljc4MDcgMTQuOTk5N0wxNS42MTQzIDEzLjM1MUwxNi40ODIxIDE1LjE1ODhIMTYuNDg5M1pNMTIuNTEyMiAxNS43NTE3TDE0LjUxNTIgMTYuMjA3M0wxNC42MDIgMTcuMTAzOUwxMi41MTIyIDE1Ljc1MTdaTTExLjcwOTYgMTkuMjY2TDEzLjY2OTIgMTkuNzE0NEwxMy4xMDUyIDIwLjE2MjdMMTEuNzE2OCAxOS4yNjZIMTEuNzA5NlpNMTEuNjUxNyAyMy4xOTI1TDEzLjI1NyAyMS45MTI2TDE0LjAwOSAyMi40MDQzTDExLjY0NDUgMjMuMTkyNUgxMS42NTE3Wk0xMy44OTMzIDI2LjAwNTRMMTUuNDYyNSAyNC43NTQ0VjI1LjQ3NzZMMTMuODkzMyAyNi4wMDU0Wk0xNi45MzA0IDI4LjUwMDJWMjYuNDQ2NUwxNy43ODM3IDI2LjE2NDVMMTYuOTMwNCAyOC41MDc0VjI4LjUwMDJaTTIwLjUzMTUgMjguNTA3NFYyNi40OTcxTDIxLjEwMjcgMjYuOTUyN0wyMC41MzE1IDI4LjUwNzRaTTIxLjYzMDYgMjUuNDkyTDIwLjUzMTUgMjQuNjE3MUwxOS45NzQ3IDI0LjE3NkwxOS43OTM5IDI0LjAzMTNMMTkuMDU2MyAyNC4yNzcyTDE4LjM4MzkgMjQuNTAxNEwxNi45MzA0IDI0Ljk4NThWMjMuNTgzVjIyLjg3NDRWMjIuNjQzTDE2LjI3OTYgMjIuMjIzNkwxNS42Nzk0IDIxLjg0MDNMMTQuMzkyMyAyMS4wMDg3TDE1LjQ5MTQgMjAuMTMzOEwxNi4wNDgyIDE5LjY5MjdMMTYuMjI5IDE5LjU0ODFMMTYuMTQ5NCAxOC43NzQzTDE2LjA3NzEgMTguMDY1N0wxNS45MjUzIDE2LjUzOTlMMTcuMjkyIDE2Ljg1MDlMMTcuOTg2MSAxNy4wMDk5TDE4LjIxMDMgMTcuMDYwNkwxOC43NjcxIDE2LjUxODJMMTkuMjczMyAxNi4wMTkzTDIwLjM3MjQgMTQuOTQ5MUwyMC45Nzk4IDE2LjIxNDVMMjEuMjgzNSAxNi44NTA5TDIxLjM4NDggMTcuMDYwNkwyMi4xNTEyIDE3LjE1NDZMMjIuODU5OSAxNy4yNDEzTDI0LjM4NTcgMTcuNDM2NkwyMy43NzgyIDE4LjcwMkwyMy40NjczIDE5LjMzODRMMjMuMzY2MSAxOS41NDgxTDIzLjc3MSAyMC4yMDYxTDI0LjEzOTggMjAuODEzNUwyNC45NDI1IDIyLjEyMjNMMjMuNTc1OCAyMi40MzMzTDIyLjg4MTYgMjIuNTkyM0wyMi42NTc0IDIyLjY0M0wyMi4zODk5IDIzLjM3MzNMMjIuMTQ0IDI0LjAzODZMMjEuNjE2MSAyNS40ODQ4TDIxLjYzMDYgMjUuNDkyWk0yNC4zNzEyIDI3LjY4M0wyMi43NjU5IDI2LjQwMzFMMjMuMDc2OCAyNS41NTcxTDI0LjM3MTIgMjcuNjgzWk0yNS4wNTA5IDIzLjYxOTJMMjUuNzU5NiAyMy40NjAxTDI2LjYyMDEgMjQuODc3NEwyNS4wNTA5IDIzLjYyNjRWMjMuNjE5MlpNMjUuOTA0MiAyMS4wNDQ5TDI4LjM3NzIgMjEuMzU1OEwyNi4zNzQyIDIxLjgxMTRMMjUuOTA0MiAyMS4wNDQ5WiIgZmlsbD0iIzE3MTcxNyIvPgo8L3N2Zz4="
              }
              width={"40"}
              height={"40"}
              alt={""}
            />
          </a>
          <span className={"header-slash"} aria-hidden={"true"}>
            {"/"}
          </span>
          <span className={"header-title"}>{"Design System"}</span>
        </div>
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
    document.title = current.textContent + " | ILMUchat Design System";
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
