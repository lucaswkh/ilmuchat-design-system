import React, { useState, useRef } from "react";
import ilmuTokens from "./tokens.json";
const modes = ["light10", "dark10"];
const families = ["Neutral", "Red", "Green", "Yellow"];
const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const titles = {
  "Base palette": "Primitive colors",
  "By role": "Semantic colors",
  "Actions & states": "Component colors",
};
export function Colors() {
  const [view, set] = useState("Base palette"),
    [opts, change] = useState({
      variant: "Primary",
      type: "Solid",
      state: "Default",
    }),
    manual = useRef(),
    returnTo = useRef(),
    timer = useRef();
  const matrix = view === "Base palette",
    actions = view === "Actions & states";
  const matches = entries.filter((x) => x.view === view),
    groups = {};
  for (const row of matches) {
    if (
      matrix &&
      families.includes(row.group) &&
      shades.some(
        (step) =>
          row.name === "palette/" + row.group.toLowerCase() + "/" + step,
      )
    )
      continue;
    (groups[row.group] ??= []).push(row);
  }
  const order = [
    "Danger",
    "Success",
    "Warning",
    "Surfaces",
    "Text",
    "Icons",
    "Borders",
    "Other roles",
    "Brand Colors",
    "Neutral",
    "Red",
    "Green",
    "Yellow",
    "Common",
  ];
  const priority = (k) => (order.includes(k) ? order.indexOf(k) : order.length);
  const index = (row) => {
    const [, family, shade] = row.name.split("/");
    return (
      ["blue", "red", "yellow"].indexOf(family) * 3 +
      ["light", "lightest", "dark"].indexOf(shade)
    );
  };
  groups["Brand Colors"]?.sort((a, b) => index(a) - index(b));
  async function copy(e, value) {
    returnTo.current = e.currentTarget;
    const status = document.getElementById("copy-status");
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = "Copied " + value;
    } catch {
      manual.current.hidden = false;
      const input = manual.current.querySelector("input");
      input.value = value;
      input.focus();
      input.select();
      status.textContent = "Press Ctrl+C or Command+C to copy.";
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => (status.textContent = ""), 3500);
  }
  function pair(row, compact = false) {
    return modes.map((mode) => {
      const source = row.sources?.[mode] ?? row.source,
        value = ilmuTokens[mode][source];
      return (
        <button
          key={mode}
          className="paired-swatch"
          data-mode={mode}
          aria-label={
            "Copy " +
            row.name +
            (mode === "light10" ? " Light" : " Dark") +
            " value " +
            value
          }
          title={row.name + " · " + source}
          onClick={(e) => copy(e, value)}
        >
          <span className="color-chip" style={{ backgroundColor: value }} />
          <code>{value}</code>
          {(row.sources || (!compact && row.group === "Danger")) && (
            <small className="alias-source">{source}</small>
          )}
        </button>
      );
    });
  }
  const examples = modes.map((mode) => (
    <Sample key={mode} mode={mode} actions={actions} {...opts} />
  ));
  return (
    <>
      <nav className="color-views" aria-label="Color views">
        {Object.entries(titles).map(([id, label]) => (
          <button
            key={id}
            data-view={id}
            aria-pressed={view === id}
            onClick={() => set(id)}
          >
            {label}
          </button>
        ))}
      </nav>
      <section
        id="context-preview"
        aria-label="Color preview"
        className={actions ? "component-playground" : ""}
      >
        {actions && (
          <>
            <h2>Actions &amp; States</h2>
            <p>
              Hover over the sample and hold the mouse button down to try both
              states.
            </p>
            <div className="theme-grid playground-samples compare">
              {examples}
            </div>
            <div className="controls">
              {Object.entries({
                variant: ["Primary", "Danger"],
                type: ["Solid", "Outlined", "Plain", "Soft"],
                state: ["Default", "Disabled"],
              }).map(([k, values]) => (
                <fieldset key={k} className="choice-set">
                  <legend>{k[0].toUpperCase() + k.slice(1)}</legend>
                  {values.map((v) => (
                    <button
                      key={v}
                      aria-pressed={opts[k] === v}
                      onClick={() => change({ ...opts, [k]: v })}
                    >
                      {v}
                    </button>
                  ))}
                </fieldset>
              ))}
            </div>
          </>
        )}
      </section>
      <p id="token-count" role="status">
        {matches.length} color tokens · Light and Dark
      </p>
      <div id="color-groups" className="paired-color-reference">
        {matrix && (
          <section className="paired-color-section">
            <h2>Base Color Matrix</h2>
            <p>
              Each shade shows its Light value first and its Dark value second.
            </p>
            <div
              className="palette-scroll"
              tabIndex={0}
              role="region"
              aria-label="Two-theme primitive palette matrix"
            >
              <table className="palette-matrix paired-palette">
                <thead>
                  <tr>
                    {["Family", ...shades].map((x) => (
                      <th scope="col" key={x}>
                        {x}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {families.map((f) => (
                    <tr key={f}>
                      <th scope="row">{f}</th>
                      {shades.map((n) => {
                        const row = byName.get(
                          "palette/" + f.toLowerCase() + "/" + n,
                        );
                        return <td key={n}>{row ? pair(row, true) : "-"}</td>;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {view === "By role" && (
          <div className="theme-grid compare color-sample-pair">{examples}</div>
        )}
        {Object.keys(groups)
          .sort((a, b) => priority(a) - priority(b))
          .map((g) => (
            <section key={g} className="paired-color-section">
              <h2>{g}</h2>
              {["Success", "Warning"].includes(g) && (
                <p>Documented aliases derived from the exported palette.</p>
              )}
              <div className="paired-theme-labels">
                <span>ILMUchat Light</span>
                <span>ILMUchat Dark</span>
              </div>
              {groups[g].map((row) => (
                <div className="paired-token-row" key={row.name}>
                  <code>{row.name}</code>
                  {pair(row)}
                </div>
              ))}
            </section>
          ))}
      </div>
      <div ref={manual} id="manual-copy" hidden>
        <label htmlFor="manual-value">Select and copy this value</label>
        <input id="manual-value" readOnly />
        <button
          onClick={() => {
            manual.current.hidden = true;
            returnTo.current?.focus();
          }}
        >
          Close
        </button>
      </div>
    </>
  );
}
function Sample({ mode, actions, variant, type, state }) {
  const [active, set] = useState(false);
  const t = ilmuTokens[mode],
    label = mode === "light10" ? "Light" : "Dark",
    get = (s) => t["brand" + variant + type + s],
    disabled = state === "Disabled";
  return (
    <div
      className="color-example"
      style={{
        background: t.neutralBackgroundBgPrimary,
        color: t.neutralTextPrimary,
        borderColor: t.neutralBorderColor,
      }}
    >
      {actions ? (
        <>
          <span className="color-example-label">{label}</span>
          <button
            className="ilmu-button"
            disabled={disabled}
            data-style={type}
            onClick={() => set(true)}
            style={{
              "--sample-bg":
                get(disabled ? "DisabledBg" : "Bg") ?? "transparent",
              "--sample-border":
                get(disabled ? "DisabledBorder" : "Border") ?? "transparent",
              "--sample-fg":
                get(disabled ? "DisabledColor" : "Color") ??
                t.neutralTextPrimary,
              "--live-hover": get("BgHover"),
              "--live-pressed": get("BgActive"),
            }}
          >
            {variant === "Danger" ? "Delete chat" : "New chat"}
          </button>
          <small className="activation-message" role="status">
            {active && "Button activated"}
          </small>
        </>
      ) : (
        <>
          <strong>ILMUchat {label}</strong>
          <strong>New chat</strong>
          <p
            className="color-message"
            style={{
              background: t.neutralBackgroundBgSecondary,
              borderColor: t.neutralBorderColor,
            }}
          >
            How can I help you today?
          </p>
          <small style={{ color: t.neutralTextSecondary }}>
            Start with a question or an idea.
          </small>
        </>
      )}
    </div>
  );
}
const brandColorSource = /^baseTools(Dark|Lightest|Light)(Blue|Red|Yellow)$/;
function classify(name) {
  if (brandColorSource.test(name)) return ["Base palette", "Brand Colors"];
  if (/^baseCommon(?:IdleBorder|AcitveBorder)$/.test(name))
    return ["By role", "Borders"];
  if (/^baseCommonDisabled$/.test(name)) return ["By role", "Other roles"];
  if (name === "neutralTextDanger" || name === "baseBgRed")
    return ["By role", "Danger"];
  if (/^baseBg/.test(name)) return ["By role", "Surfaces"];
  const actionMatch = name.match(
    /^brand(Primary|Danger)(Solid|Outlined|Plain|Soft)/,
  );
  if (actionMatch)
    return ["Actions & states", actionMatch[1] + " / " + actionMatch[2]];
  if (/^base/.test(name)) {
    const family =
      name.match(/^base(Neutral|Red|Green|Yellow|Common|Tools|Bg)/)?.[1] ??
      "Extended";
    return [
      "Base palette",
      { Bg: "Background accents", Tools: "Tool colors" }[family] ?? family,
    ];
  }
  const role = name.match(/^neutral(Background|Text|Icon|Border)/)?.[1];
  return [
    "By role",
    { Background: "Surfaces", Text: "Text", Icon: "Icons", Border: "Borders" }[
      role
    ] ?? "Other roles",
  ];
}

const explicitNames = {
  baseCommonDisabled: "color/state/disabled",
  baseCommonIdleBorder: "color/border/idle",
  baseCommonAcitveBorder: "color/border/active",
  neutralBackgroundBgPrimary: "color/surface/canvas",
  neutralBackgroundBgSecondary: "color/surface/subtle",
  neutralBackgroundBgContainer: "color/surface/container",
  neutralBorderColor: "color/border/default",
  neutralTextDanger: "color/danger/foreground",
  baseBgRed: "color/danger/background",
  brandLinkColor: "color/link/default",
  brandLinkHover: "color/link/hover",
  brandLinkActive: "color/link/pressed",
};
const sharedHoverSources = [
  "brandPrimaryOutlinedBgHover",
  "brandPrimaryPlainBgHover",
];
const shareHover = ["light10", "dark10"].every(
  (mode) =>
    ilmuTokens[mode][sharedHoverSources[0]] ===
    ilmuTokens[mode][sharedHoverSources[1]],
);
function segments(value) {
  return value.replace(/([a-z])([A-Z0-9])/g, "$1/$2").toLowerCase();
}
function tokenName(oldName) {
  const brand = oldName.match(brandColorSource);
  if (brand)
    return "brand/" + brand[2].toLowerCase() + "/" + brand[1].toLowerCase();
  if (explicitNames[oldName]) return explicitNames[oldName];
  if (shareHover && sharedHoverSources.includes(oldName))
    return "button/primary/shared/bg/hover";
  const button = oldName.match(
    /^brand(Primary|Danger)(Solid|Outlined|Plain|Soft)(.+)$/,
  );
  if (button) {
    const [, variant, type, property] = button;
    const match = property.match(
      /^(Disabled)?(Bg|Color|Border)(Hover|Active)?$/,
    );
    if (match) {
      const [, disabled, kind, state] = match;
      const suffix = disabled
        ? "/disabled"
        : state === "Active"
          ? "/pressed"
          : state
            ? "/hover"
            : "";
      return (
        [
          "button",
          variant.toLowerCase(),
          type.toLowerCase(),
          { Bg: "bg", Color: "text", Border: "border" }[kind],
        ].join("/") + suffix
      );
    }
  }
  if (oldName.startsWith("baseBg"))
    return "color/surface/accent/" + segments(oldName.slice(6));
  const palette = oldName.match(
    /^base(Neutral|Red|Green|Yellow|Common|Tools)(.+)$/,
  );
  if (palette)
    return "palette/" + palette[1].toLowerCase() + "/" + segments(palette[2]);
  const role = oldName.match(/^neutral(Background|Text|Icon|Border)(.+)$/);
  if (role)
    return (
      "color/" +
      { Background: "surface", Text: "text", Icon: "icon", Border: "border" }[
        role[1]
      ] +
      "/" +
      segments(role[2])
    );
  return "color/" + segments(oldName);
}

const entries = [];
const byName = new Map();
for (const [oldName, value] of Object.entries(ilmuTokens.light10)) {
  if (!/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(String(value))) continue;
  const name = tokenName(oldName);
  const existing = byName.get(name);
  if (
    existing &&
    shareHover &&
    sharedHoverSources.includes(oldName) &&
    sharedHoverSources.includes(existing.source)
  ) {
    existing.aliases.push(oldName);
    continue;
  }
  // Preserve separate roles when a proposed name collides with another source.
  const distinctName = existing
    ? name + "/legacy-" + segments(oldName).replaceAll("/", "-")
    : name;
  const [view, group] = classify(oldName);
  const label =
    distinctName
      .split("/")
      .slice(view === "Actions & states" ? 3 : 2)
      .join(" / ") || distinctName;
  const row = {
    name: distinctName,
    source: oldName,
    aliases: [oldName],
    view,
    group: distinctName.includes("/shared/")
      ? "Primary / Shared states"
      : group,
    label,
  };
  byName.set(distinctName, row);
  entries.push(row);
}
// These aliases document roles using existing palette values. The export remains the source of values.
const feedbackAliases = [
  ["Success", "foreground", "baseGreen800", "baseGreen300"],
  ["Success", "background", "baseToolsLightestGreen", "baseGreen900"],
  ["Warning", "foreground", "baseYellow800", "baseYellow200"],
  ["Warning", "background", "baseToolsLightestYellow", "baseYellow900"],
];
for (const [group, part, light10, dark10] of feedbackAliases) {
  entries.push({
    name: "color/" + group.toLowerCase() + "/" + part,
    sources: { light10, dark10 },
    view: "By role",
    group,
    label: part,
  });
}
