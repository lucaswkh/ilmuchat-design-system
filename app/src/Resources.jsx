import React, { useState, useEffect } from "react";

import { Button } from "./Button.jsx";
const paths = [
  [
    "colors",
    "Foundations",
    "Compare light and dark colours and trace their roles.",
  ],
  [
    "button-actions",
    "Components",
    "Try button states and copy an icon for your design.",
  ],
  [
    "conversation",
    "AI Patterns",
    "Stop a reply mid-sentence, then resume or retry.",
  ],
  [
    "implementation",
    "React Guide",
    "Inspect a working button and its design tokens.",
  ],
];
function Routes() {
  return (
    <div className="routes">
      {paths.map(([id, label, desc], i) => (
        <a href={"#" + id} key={id}>
          <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
            {
              [
                <g>
                  <circle cx="15" cy="17" r="13" fill="#96c3ff" />
                  <circle cx="28" cy="17" r="13" fill="#ffabbe" />
                  <circle cx="22" cy="28" r="13" fill="#ffcb60" />
                </g>,
                <g fill="#5794fd">
                  <rect x="2" y="5" width="40" height="15" rx="6" />
                  <rect
                    x="2"
                    y="24"
                    width="19"
                    height="15"
                    rx="6"
                    fill="#96c3ff"
                  />
                  <circle cx="34" cy="31" r="8" />
                </g>,
                <path
                  fill="#ffabbe"
                  d="M2 21Q22 20 22 0Q24 20 43 21Q24 24 22 44Q20 24 2 21"
                />,
                <path
                  stroke="#ffba36"
                  strokeWidth="5"
                  fill="none"
                  d="M15 10L4 22L15 34M29 10L40 22L29 34"
                />,
              ][i]
            }
          </svg>
          <div>
            <strong>{label} ↗</strong>
            <span>{desc}</span>
          </div>
        </a>
      ))}
    </div>
  );
}
function Intro({ title, children }) {
  return (
    <header className="doc-intro">
      <h1>{title}</h1>
      <p className="lead">{children}</p>
    </header>
  );
}
const answers = [
  "Take the Kelana Jaya Line from KL Sentral to Pasar Seni. From there, follow the signs to Central Market. Allow a few extra minutes to explore the stalls along the way.",
  "Start at KL Sentral and ride one stop towards Gombak. Get off at Pasar Seni and walk to Central Market.",
];
function Conversation() {
  const [phase, set] = useState("ready"),
    [pos, seek] = useState(0),
    [version, switchTo] = useState(0);
  const reply = answers[version];
  useEffect(() => {
    if (phase !== "writing") return;
    if (pos >= reply.length) {
      set("complete");
      return;
    }
    const timer = setTimeout(() => seek(pos + 1), 24);
    return () => clearTimeout(timer);
  }, [phase, pos]);
  useEffect(() => {
    function leave() {
      if (location.hash !== "#conversation")
        set((p) => (p === "writing" ? "paused" : p));
    }
    window.addEventListener("hashchange", leave);
    return () => window.removeEventListener("hashchange", leave);
  }, []);
  function start(retry = false) {
    if (retry) switchTo(1 - version);
    seek(0);
    set("writing");
  }
  const states = {
    ready: ["Ready", "Let people choose when to send their question."],
    writing: [
      "Responding",
      "Keep Stop in reach and show the reply as it arrives.",
    ],
    paused: [
      "Stopped",
      "Keep the partial answer visible. Resume from the last character or start again.",
    ],
    failed: [
      "Connection lost",
      "Keep the question intact so people can retry without typing it again.",
    ],
    complete: [
      "Complete",
      "Offer another answer without asking people to repeat the question.",
    ],
  };
  return (
    <>
      <Intro title="Conversation Flow">
        Give people control while ILMUchat responds. This demo uses two scripted
        replies and sends no data.
      </Intro>
      <div className="studio">
        <div className="chatbox">
          <div className="bubble">
            How do I get from KL Sentral to Central Market by train?
          </div>
          <b>ILMUchat</b>
          {phase === "failed" && <p role="alert">Connection lost. Retry to send the same question.</p>}
          {phase === "failed" && <p role="alert">Connection lost. Retry to send the same question.</p>}
          <div className="reply">
            {phase === "ready"
              ? "Send the sample question to begin."
              : reply.slice(0, pos)}
            {phase === "writing" && <span aria-hidden="true">▍</span>}
          </div>
          <div className="actions">
            {phase === "writing" && <Button plain onClick={() => set("failed")}>Simulate connection loss</Button>}
            {phase === "writing" && <Button plain onClick={() => set("failed")}>Simulate connection loss</Button>}
            {phase === "writing" ? (
              <Button onClick={() => set("paused")}>Stop</Button>
            ) : (
              <Button
                onClick={() =>
                  phase === "paused"
                    ? set("writing")
                    : start(phase === "complete")
                }
              >
                {
                  {
                    ready: "Send question",
                    paused: "Resume",
                    complete: "Regenerate",
                    failed: "Retry",
                  }[phase]
                }
              </Button>
            )}
            {phase === "paused" && (
              <Button plain onClick={() => start()}>
                Start again
              </Button>
            )}
            <Button
              plain
              onClick={() => {
                seek(0);
                set("ready");
                switchTo(0);
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </div>
      <div className="explain">
        <div role="status">
          <strong>{states[phase][0]}</strong>
          <p>{states[phase][1]}</p>
        </div>

      </div>
    </>
  );
}
function Guide() {
  const [danger, toggle] = useState(false),
    [plain, style] = useState(false),
    [msg, say] = useState("");
  const label = danger ? "Delete" : "Save";
  const code =
    'import { Button } from "./Button.jsx"\n\n<Button' +
    (plain ? " plain" : "") +
    (danger ? " danger" : "") +
    " onClick={handleClick}>" +
    label +
    "</Button>";
  return (
    <>
      <Intro title="React Guide">
        Use this example to connect button options to the design tokens behind
        them.
      </Intro>
      <div className="studio">
        <Button
          danger={danger}
          plain={plain}
          onClick={() => say(label + " pressed. This example changes no data.")}
        >
          {label}
        </Button>
      </div>
      <div className="actions">
        {[
          ["Plain", plain, style],
          ["Danger", danger, toggle],
        ].map(([name, on, fn]) => (
          <Button
            key={name}
            plain
            aria-pressed={on}
            onClick={() => {
              fn(!on);
              say("");
            }}
          >
            {name}
          </Button>
        ))}
        <Button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              say("Code copied");
            } catch {
              say("Select the code below to copy it manually.");
            }
          }}
        >
          Copy code
        </Button>
        <span role="status">{msg}</span>
      </div>
      <pre>{code}</pre>
      <h2>Token Path</h2>
      <p className="trace">
        {plain ? "Text" : "Surface"} → {danger ? "Danger" : "Primary"} →{" "}
        {plain ? "--demo-ink" : "--demo-fill"} → {danger ? "Red" : "Neutral"}
      </p>
      <p>
        Copy Button.jsx and button.css into your React project. Import the
        stylesheet and define handleClick in the parent component. These example
        tokens are local to this preview.
      </p>
    </>
  );
}
export const pages = {
  routes: <Routes />,
  conversation: <Conversation />,
  implementation: <Guide />,
  accessibility: (
    <>
      <Intro title="Accessibility">
        Check each interaction with a keyboard, a screen reader and both colour
        themes.
      </Intro>
      {[
        [
          "Keyboard",
          "Tab through the controls in reading order. Open a dialog, press Escape and confirm that focus returns to the trigger.",
          "modals-dialogs",
        ],
        [
          "Colour and Meaning",
          "Check normal text at 4.5:1 contrast or higher. Pair colour with an icon and a clear message.",
          "toasts-notifications",
        ],
        [
          "Live Responses",
          "Announce the status once when it changes. Let people read the answer at their own pace without announcing every new word.",
          "conversation",
        ],
      ].map(([t, p, id]) => (
        <section key={t}>
          <h2>{t}</h2>
          <p>{p}</p>
          <a href={"#" + id}>Inspect example →</a>
        </section>
      ))}
    </>
  ),
  changes: (
    <>
      <Intro title="Changelog">Changes to the documentation preview.</Intro>
      <section>
        <h2>December 2026</h2>
        <p>
          Added an introduction, a conversation demo with interruption and
          recovery, a React button example and accessibility checks.
        </p>
        <p>
          Updated page titles and added a keyboard shortcut to skip navigation.
          The site now uses React and shared design tokens.
        </p>
      </section>
    </>
  ),
};

