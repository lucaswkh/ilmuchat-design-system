import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Choices } from "./Playground";
import icons from "./icons.json";
function Glyph({ name }) {
  const icon =
    icons.Outlined[
      name === "Warning" ? "Exclaimation" : name === "Sync" ? "Refresh" : name
    ];
  return (
    <span
      aria-hidden
      style={{
        display: "inline-block",
        width: 18,
        height: 18,
        background: "currentColor",
        mask:
          'url("data:image/svg+xml;charset=utf-8,' +
          encodeURIComponent(icon.svg) +
          '") center/contain no-repeat',
      }}
    />
  );
}
export function Notice({ variant, layout, onAction }) {
  const [title, description, icon, treatment] = noticeText[variant],
    full = layout !== "Message";
  const tone =
    variant === "Dismissible"
      ? "Neutral"
      : variant === "Retry error"
        ? "Error"
        : variant;
  const retry = treatment === "Retry";
  const Action = onAction ? "button" : "span";
  return (
    <div
      className={
        "demo-notification" + (treatment === "None" ? "" : " has-action")
      }
      data-tone={tone}
      data-desc={String(full)}
    >
      <span style={{ display: "inline-flex" }}>
        <Glyph name={icon} />
      </span>
      <span>
        {full ? (
          <>
            <strong>{title}</strong>
            <small>{description}</small>
          </>
        ) : (
          <span>{title}</span>
        )}
      </span>
      {treatment !== "None" && (
        <Action
          className="notification-action"
          aria-hidden={!onAction}
          aria-label={retry ? "Retry sending" : "Dismiss notification"}
          onClick={() => onAction?.(treatment)}
        >
          <Glyph name={retry ? "Sync" : "Close"} />
        </Action>
      )}
    </div>
  );
}
export function Matrix() {
  return (
    <div className="notice-matrix" id="notice-tones">
      <h3>Message</h3>
      <h3>Title + description</h3>
      {Object.keys(noticeText).map((variant) => (
        <React.Fragment key={variant}>
          {layouts.map((layout) => (
            <Notice key={layout} variant={variant} layout={layout} />
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}
const layouts = ["Message", "Title + description"];
const positions = [
  "Top left",
  "Top center",
  "Top right",
  "Bottom left",
  "Bottom center",
  "Bottom right",
  "Inline banner",
];
export function Toasts() {
  const [variant, setVariant] = useState("Success"),
    [layout, setLayout] = useState("Message"),
    [preview, show] = useState("Success"),
    [demo, place] = useState(null),
    [status, say] = useState("");
  useEffect(() => {
    const reset = () => place(null);
    window.addEventListener("hashchange", reset);
    return () => window.removeEventListener("hashchange", reset);
  }, []);
  useEffect(() => {
    if (
      !demo ||
      demo.position === "Inline banner" ||
      noticeText[demo.variant][3] !== "None"
    )
      return;
    const timer = setTimeout(() => place(null), 5000);
    return () => clearTimeout(timer);
  }, [demo]);
  function act(type, floating) {
    const retry = type === "Retry";
    say(retry ? "Message sent." : "Notification dismissed.");
    if (floating)
      place(retry ? { ...demo, variant: "Sent", layout: "Message" } : null);
    else show(retry ? "Sent" : null);
    document
      .querySelector(
        floating
          ? "#notice-placement [aria-pressed=true]"
          : "#notice-options fieldset:last-child [aria-pressed=true]",
      )
      ?.focus();
  }
  const example = demo && <Notice {...demo} onAction={(t) => act(t, true)} />;
  const inline = demo?.position === "Inline banner";
  return (
    <div className="component-lab">
      <div
        id="notice-preview"
        className="notice-preview"
        aria-label="Notification preview"
      >
        {preview && (
          <Notice
            variant={preview}
            layout={layout}
            onAction={(t) => act(t, false)}
          />
        )}
      </div>
      <div id="notice-options">
        <Choices
          label="Variant"
          value={variant}
          values={Object.keys(noticeText)}
          onChange={(x) => {
            setVariant(x);
            show(x);
          }}
        />
        <Choices
          label="Layout"
          value={layout}
          values={layouts}
          onChange={(x) => {
            setLayout(x);
            show(variant);
          }}
        />
      </div>
      <div id="notice-placement">
        <Choices
          label="Demo placement"
          values={positions}
          value={demo?.position}
          onChange={(position) => {
            place({ position, variant, layout });
            say(noticeText[variant][0]);
          }}
        />
        <div className="inline-notice-demo">{inline && example}</div>
      </div>
      <p id="notice-result" role="status" className="visually-hidden">
        {status}
      </p>
      {createPortal(
        <div
          id="floating-notice"
          className="floating-notice"
          data-position={demo?.position}
        >
          {!inline && example}
        </div>,
        document.body,
      )}
    </div>
  );
}
const noticeText = {
  Success: ["Success message", "Your changes were saved.", "Success", "None"],
  Warning: [
    "Warning message",
    "Your connection is unstable.",
    "Warning",
    "None",
  ],
  Error: ["Error message", "Your message could not be sent.", "Error", "None"],
  Neutral: [
    "Chat archived",
    "Find it in your chat history.",
    "Success",
    "None",
  ],
  Dismissible: [
    "Chat archived",
    "Find it in your chat history.",
    "Success",
    "Dismiss",
  ],
  "Retry error": [
    "Error message",
    "Your message could not be sent.",
    "Error",
    "Retry",
  ],
};

Object.defineProperty(noticeText, "Sent", {
  value: ["Message sent.", "", "Success", "None"],
});
