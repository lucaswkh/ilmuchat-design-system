import React, {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import techImage from "./chip.jpg";
import icons from "./icons.json";
const Context = createContext(null);
const titles = {
  confirm: "Archive chat?",
  delete: "Manage archived chat",
  pages: "Conversation tips",
  settings: "Settings",
  report: "Report conversation",
  file: "Project brief.pdf",
  image: "Circuit board close-up",
  video: "Signal flow",
};
export function DialogProvider({ children }) {
  const [kind, open] = useState(null),
    [result, say] = useState(""),
    [saved, save] = useState({ name: "Faizal", share: false });
  return (
    <Context.Provider
      value={{
        open: (k) => {
          say("");
          open(k);
        },
        result,
      }}
    >
      {children}
      {kind && (
        <Dialog
          kind={kind}
          saved={saved}
          save={save}
          finish={(value) => {
            open(null);
            say(outcomes[value] || "");
          }}
        />
      )}
    </Context.Provider>
  );
}
export function useDialog() {
  return useContext(Context);
}
export function Spec({ kind }) {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  React.useEffect(() => {
    const sync = () => setTheme(document.documentElement.dataset.theme);
    window.addEventListener("docs-theme", sync);
    return () => window.removeEventListener("docs-theme", sync);
  }, []);
  return (
    <div className="dialog-spec" aria-hidden="true" data-spec={kind}>
      <div className="spec-window">
        <header>
          <strong>{titles[kind]}</strong>
          <span>×</span>
        </header>
        {kind === "settings" ? (
          <div className="spec-settings">
            <div>
              <span>General</span>
              <span>Account</span>
              <span>Chat Management</span>
            </div>
            <div>
              <span>Theme · {theme === "dark" ? "Dark" : "Light"}</span>
              <span>Language · English (GB)</span>
              <span>Location sharing</span>
            </div>
          </div>
        ) : kind === "report" ? (
          <>
            <p>Why are you reporting this conversation?</p>
            <div>○ Misinformation or false claims</div>
            <div>○ Privacy violation</div>
            <div className="spec-slot">Tell us more</div>
          </>
        ) : (
          <>
            {kind === "delete" && (
              <div className="spec-row">
                <span>Show in archived chats</span>
                <span className="spec-toggle" />
              </div>
            )}
            <div className="spec-slot">
              {
                {
                  confirm: "Find this chat in your archive later.",
                  delete: "Smart City in Malaysia",
                  pages: tips[0],
                }[kind]
              }
            </div>
            {kind === "pages" ? (
              <footer className="paging">
                <span>‹</span>
                <span>1 / 7</span>
                <span>›</span>
              </footer>
            ) : (
              <footer>
                {kind === "delete" ? (
                  <span className="spec-danger">DELETE</span>
                ) : (
                  <span>CANCEL</span>
                )}
                <span className="spec-fill">CONFIRM</span>
              </footer>
            )}
          </>
        )}
      </div>
    </div>
  );
}
function Action({ children, value, variant = "" }) {
  return (
    <button
      type="submit"
      className={"component-action " + variant}
      value={value}
    >
      {children}
    </button>
  );
}
export function Dialog({ kind, finish, saved, save }) {
  const ref = useRef(),
    [page, go] = useState(0),
    [tab, select] = useState("General"),
    [draft, edit] = useState(saved),
    [text, set] = useState(""),
    [zoom, scale] = useState(100);
  useLayoutEffect(() => {
    const el = ref.current;
    el.showModal();
    if (kind === "video") play(el);
    return () => {
      if (el.open) el.close();
    };
  }, [kind]);
  return (
    <dialog
      ref={ref}
      className={
        "component-dialog" +
        (["pages", "confirm", "delete"].includes(kind) ? "" : " wide")
      }
      data-product-dialog=""
      id="component-dialog"
      aria-labelledby="component-dialog-title"
      onClose={(e) => finish(e.currentTarget.returnValue)}
    >
      <header>
        <h2 id="component-dialog-title">{titles[kind]}</h2>
        <button
          type="button"
          className="component-icon-action"
          aria-label="Close dialog"
          onClick={() => ref.current.close()}
        >
          ×
        </button>
      </header>
      <div id="component-dialog-body">
        <form
          method="dialog"
          onSubmit={() => {
            if (kind === "settings") save(draft);
          }}
        >
          {kind === "confirm" && (
            <>
              <div className="spec-slot">
                You can find this chat in your archive later.
              </div>
              <footer>
                <Action value="cancel" variant="secondary">
                  Cancel
                </Action>
                <Action value="confirmed">Confirm</Action>
              </footer>
            </>
          )}
          {kind === "delete" && (
            <>
              <label className="spec-row">
                Show in archived chats{" "}
                <input
                  className="switch"
                  type="checkbox"
                  role="switch"
                  defaultChecked
                />
              </label>
              <div className="spec-slot">Smart City in Malaysia</div>
              <footer>
                <Action value="deleted" variant="plain-danger">
                  Delete
                </Action>
                <Action value="chat-saved">Confirm</Action>
              </footer>
            </>
          )}
          {kind === "pages" && (
            <>
              <p className="spec-slot" aria-live="polite">
                {tips[page]}
              </p>
              <footer className="page-actions">
                <button
                  type="button"
                  aria-label="Previous tip"
                  className="component-icon-action"
                  disabled={!page}
                  onClick={() => go(page - 1)}
                >
                  ‹
                </button>
                <span>
                  {page + 1} / {tips.length}
                </span>
                <button
                  type="button"
                  aria-label="Next tip"
                  className="component-icon-action"
                  disabled={page === tips.length - 1}
                  onClick={() => go(page + 1)}
                >
                  ›
                </button>
              </footer>
            </>
          )}
          {kind === "settings" && (
            <>
              <div className="settings-demo">
                <nav className="settings-list" aria-label="Settings panels">
                  {["General", "Account", "Chat management"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      className="component-icon-action"
                      aria-pressed={t === tab}
                      onClick={() => select(t)}
                    >
                      {t}
                    </button>
                  ))}
                </nav>
                <div id="demo-settings-panel">
                  {tab === "General" ? (
                    <>
                      <p>
                        Theme ·{" "}
                        {document.documentElement.dataset.theme === "dark"
                          ? "Dark"
                          : "Light"}
                      </p>
                      <p>Language · English (GB)</p>
                      <label>
                        <input
                          type="checkbox"
                          className="switch"
                          role="switch"
                          checked={draft.share}
                          onChange={(e) =>
                            edit({ ...draft, share: e.target.checked })
                          }
                        />{" "}
                        Allow location sharing
                      </label>
                    </>
                  ) : tab === "Account" ? (
                    <>
                      <label>
                        Name{" "}
                        <input
                          type="text"
                          value={draft.name}
                          onChange={(e) =>
                            edit({ ...draft, name: e.target.value })
                          }
                        />
                      </label>
                      <p>faizal@example.com</p>
                    </>
                  ) : (
                    <>
                      <p>Archived chats</p>
                      <ul>
                        <li>Smart City in Malaysia</li>
                        <li>Smart City Planning Meeting Planner</li>
                      </ul>
                    </>
                  )}
                </div>
              </div>
              <footer>
                <Action value="settings-saved">Save</Action>
              </footer>
            </>
          )}
          {kind === "report" && (
            <>
              <fieldset className="report-reasons">
                <legend>Why are you reporting this conversation?</legend>
                <div className="report-options">
                  {reasons.map((reason) => (
                    <label key={reason}>
                      <input type="radio" name="reason" required /> {reason}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="dialog-field">
                Tell us more (optional)
                <textarea
                  maxLength={100}
                  rows={3}
                  placeholder="Provide more details"
                  value={text}
                  onChange={(e) => set(e.target.value)}
                  aria-describedby="report-count"
                />
              </label>
              <small id="report-count">{text.length} / 100</small>
              <footer>
                <button
                  type="button"
                  className="component-action secondary"
                  onClick={() => ref.current.close()}
                >
                  Cancel
                </button>
                <Action value="reported">Submit report</Action>
              </footer>
            </>
          )}
          {kind === "image" && (
            <img
              className="viewer-image"
              src={techImage}
              alt="Circuit board with illuminated purple and cyan traces"
            />
          )}
          {kind === "video" && (
            <>
              <video
                className="viewer-video"
                controls
                muted
                playsInline
                poster={techImage}
                aria-label="Signal flow video"
              />
              <p className="video-status" role="status">
                Preparing the clip.
              </p>
            </>
          )}
          {kind === "file" && (
            <div className="pdf-preview">
              <div className="pdf-tools">
                <span>Page 1 of 1</span>
                <label>
                  Zoom{" "}
                  <input
                    type="range"
                    min="100"
                    max="175"
                    step="25"
                    value={zoom}
                    onChange={(e) => scale(+e.target.value)}
                  />
                </label>
                <a href={pdfSource} download="Project brief.pdf">
                  Download PDF
                </a>
              </div>
              <div className="pdf-scroll">
                <article className="pdf-page" style={{ width: zoom + "%" }}>
                  <h3>Project Brief</h3>
                  <p>A short reference for a product design kickoff.</p>
                  <h4>Goals</h4>
                  <p>
                    Define the scope, agree on milestones and identify owners.
                  </p>
                  <h4>Next steps</h4>
                  <p>Review the brief and share feedback with the team.</p>
                </article>
              </div>
            </div>
          )}
        </form>
      </div>
    </dialog>
  );
}
function Icon({ name }) {
  return (
    <span
      aria-hidden
      style={{
        display: "inline-block",
        width: 22,
        height: 22,
        background: "currentColor",
        mask:
          'url("data:image/svg+xml;charset=utf-8,' +
          encodeURIComponent(icons.Outlined[name].svg) +
          '") center/contain no-repeat',
      }}
    />
  );
}
export function Attachments() {
  const [kind, select] = useState("file"),
    [files, set] = useState({}),
    [message, say] = useState(""),
    { open } = useDialog();
  const ready = files[kind],
    image = kind === "image",
    name = image ? "Circuit board close-up" : "Project brief.pdf",
    label = image ? "Image" : "PDF";
  function change() {
    set({ ...files, [kind]: !ready });
    say(name + (ready ? " removed." : " attached."));
    requestAnimationFrame(() =>
      document.querySelector("#attachment-playground button")?.focus(),
    );
  }
  return (
    <>
      <div className="attach-formats" role="group" aria-label="Attachment type">
        {["file", "image"].map((k) => (
          <button
            key={k}
            data-kind={k}
            aria-pressed={kind === k}
            onClick={() => select(k)}
          >
            {k === "file" ? "PDF" : "Image"}
          </button>
        ))}
      </div>
      <div className="attachment-demo">
        <div className="attach-frame">
          <h3>Add an Attachment</h3>
          <div id="attachment-playground">
            <div className="attach-content">
              {ready ? (
                <div className="attach-file">
                  {image ? (
                    <img alt="" src={techImage} />
                  ) : (
                    <Icon name="Upload" />
                  )}
                  <div>
                    <strong>{name}</strong>
                    <small>
                      {label} · {image ? "83.3" : "0.8"} KB
                    </small>
                  </div>
                  <button
                    className="attach-remove"
                    aria-label={"Remove " + name}
                    onClick={change}
                  >
                    <Icon name="Delete" />
                  </button>
                </div>
              ) : (
                <button className="attach-drop" onClick={change}>
                  <Icon name={image ? "Image" : "Upload"} />
                  <strong>Upload sample {label}</strong>
                  <small>Click to add an attachment.</small>
                </button>
              )}
              <button
                disabled={!ready}
                className="component-action attach-preview"
                onClick={() => open(kind)}
              >
                Preview
              </button>
            </div>
          </div>
        </div>
      </div>
      <p className="visually-hidden" role="status">
        {message}
      </p>
    </>
  );
}
const outcomes = {
  confirmed: "Sample chat archived.",
  deleted: "Sample chat deleted.",
  reported: "Sample report submitted.",
  "chat-saved": "Sample chat settings saved.",
  "settings-saved": "Settings saved.",
};
const pdfSource =
  "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PCAvVHlwZSAvQ2F0YWxvZyAvUGFnZXMgMiAwIFIgPj4KZW5kb2JqCjIgMCBvYmoKPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFszIDAgUl0gL0NvdW50IDEgPj4KZW5kb2JqCjMgMCBvYmoKPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWzAgMCA1OTUgODQyXSAvUmVzb3VyY2VzIDw8IC9Gb250IDw8IC9GMSA0IDAgUiA+PiA+PiAvQ29udGVudHMgNSAwIFIgPj4KZW5kb2JqCjQgMCBvYmoKPDwgL1R5cGUgL0ZvbnQgL1N1YnR5cGUgL1R5cGUxIC9CYXNlRm9udCAvSGVsdmV0aWNhID4+CmVuZG9iago1IDAgb2JqCjw8IC9MZW5ndGggMjk5ID4+CnN0cmVhbQpCVCAvRjEgMjIgVGYgNTYgNzYwIFRkIChQcm9qZWN0IGJyaWVmKSBUaiAvRjEgMTIgVGYgMCAtMzIgVGQgKEEgc2hvcnQgcmVmZXJlbmNlIGZvciBhIHByb2R1Y3QgZGVzaWduIGtpY2tvZmYuKSBUaiAwIC0zMiBUZCAoR29hbHMpIFRqIDAgLTMyIFRkIChEZWZpbmUgdGhlIHNjb3BlLCBhZ3JlZSBvbiBtaWxlc3RvbmVzIGFuZCBpZGVudGlmeSBvd25lcnMuKSBUaiAwIC0zMiBUZCAoTmV4dCBzdGVwcykgVGogMCAtMzIgVGQgKFJldmlldyB0aGUgYnJpZWYgYW5kIHNoYXJlIGZlZWRiYWNrIHdpdGggdGhlIHRlYW0uKSBUaiBFVAplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA2CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAwOSAwMDAwMCBuIAowMDAwMDAwMDU4IDAwMDAwIG4gCjAwMDAwMDAxMTUgMDAwMDAgbiAKMDAwMDAwMDI0MSAwMDAwMCBuIAowMDAwMDAwMzExIDAwMDAwIG4gCnRyYWlsZXIKPDwgL1NpemUgNiAvUm9vdCAxIDAgUiA+PgpzdGFydHhyZWYKNjYxCiUlRU9GCg==";
const tips = [
  "Start with a clear question.",
  "Add context for a more specific answer.",
  "Ask for examples.",
  "Specify your preferred language.",
  "Tell ILMUchat the format you need.",
  "Ask a follow-up to refine the answer.",
  "Review the result before sharing it.",
];
const reasons = [
  "Misinformation or false claims",
  "Privacy violation",
  "Age-inappropriate content",
  "Offensive or insensitive content",
  "Misleading or misrepresentation",
  "Child exploitation",
  "Spam, fraud or deception",
  "Race, religion or royalty issues",
  "Intellectual property infringement",
  "Violence or self-harm",
  "Bullying or harassment",
  "Sexual exploitation or abuse",
  "Other",
];
function play(dialog) {
  const body = dialog;
  const video = body.querySelector("video");
  const status = body.querySelector(".video-status");
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");
  const still = new Image();
  still.src = techImage;
  still
    .decode()
    .then(() => {
      if (!video.isConnected || !dialog.open) return;
      if (!canvas.captureStream || typeof MediaRecorder === "undefined") {
        status.textContent = "This browser cannot play the generated clip.";
        return;
      }
      const stream = canvas.captureStream(24);
      let recorder;
      try {
        recorder = new MediaRecorder(stream);
      } catch {
        stream.getTracks().forEach((track) => track.stop());
        status.textContent = "This browser cannot play the generated clip.";
        return;
      }
      const chunks = [];
      let url;
      let frame;
      let cancelled = false;
      let start;
      function draw(now) {
        start ??= now;
        const progress = Math.min(1, (now - start) / 4000);
        const scale = 1 + 0.12 * progress;
        ctx.drawImage(
          still,
          -(scale - 1) * 180,
          -(scale - 1) * 110,
          640 * scale,
          360 * scale,
        );
        const x = 50 + progress * 540;
        const glow = ctx.createRadialGradient(x, 180, 0, x, 180, 100);
        glow.addColorStop(0, "rgba(154,206,255,.38)");
        glow.addColorStop(1, "rgba(154,206,255,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, 640, 360);
        if (progress < 1) frame = requestAnimationFrame(draw);
        else if (recorder.state === "recording") recorder.stop();
      }
      recorder.addEventListener("dataavailable", (event) => {
        if (event.data.size) chunks.push(event.data);
      });
      recorder.addEventListener("stop", () => {
        stream.getTracks().forEach((track) => track.stop());
        if (cancelled || !video.isConnected) return;
        if (!chunks.length) {
          status.textContent = "The clip could not be prepared.";
          return;
        }
        url = URL.createObjectURL(
          new Blob(chunks, { type: recorder.mimeType }),
        );
        video.src = url;
        status.textContent = "Ready to play · silent clip";
      });
      dialog.addEventListener(
        "close",
        () => {
          cancelled = true;
          cancelAnimationFrame(frame);
          if (recorder.state !== "inactive") recorder.stop();
          stream.getTracks().forEach((track) => track.stop());
          if (url) URL.revokeObjectURL(url);
        },
        { once: true },
      );
      recorder.start();
      frame = requestAnimationFrame(draw);
    })
    .catch(() => {
      status.textContent = "The clip could not be prepared.";
    });
}
