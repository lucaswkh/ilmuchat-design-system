import React, { useState, useRef } from "react";
import tokens from "./tokens.json";
import icons from "./icons.json";
export function Choices({ label, values, value, onChange }) {
  return (
    <fieldset className="play-options">
      <legend>{label}</legend>
      <div className="play-choices">
        {values.map((x) => (
          <button
            key={x}
            aria-pressed={x === value}
            onClick={() => onChange(x)}
          >
            {x}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
const url = (a) =>
  a.svg
    ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(a.svg)
    : "data:image/png;base64," + a.png;
export function Icons() {
  const [size, setSize] = useState("24 px"),
    field = useRef(null),
    timer = useRef();
  async function copy(e, name, a) {
    const tile = e.currentTarget,
      el = field.current,
      svg =
        a.svg ||
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><image width="24" height="24" href="' +
          url(a) +
          '"/></svg>';
    let ok = false;
    el.hidden = true;
    try {
      await navigator.clipboard.writeText(svg);
      ok = true;
    } catch {
      el.hidden = false;
      el.value = svg;
      el.focus();
      el.select();
      try {
        ok = document.execCommand("copy");
      } catch {}
      if (ok) {
        el.hidden = true;
        tile.focus();
      }
    }
    const status = document.querySelector("#copy-status");
    status.textContent = ok
      ? name + " SVG copied."
      : "SVG selected. Press Ctrl+C or Command+C to copy.";
    clearTimeout(timer.current);
    timer.current = setTimeout(() => (status.textContent = ""), 3500);
  }
  return (
    <>
      <div
        id="icon-catalog"
        role="region"
        aria-label="Icon previews"
        tabIndex={0}
      >
        {["Outlined", "Filled"].map((group) => (
          <div key={group}>
            <h3>{group}</h3>
            <div className="icon-group">
              {Object.entries(icons[group])
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([key, a]) => {
                  const name = key === "Exclaimation" ? "Exclamation" : key;
                  return (
                    <button
                      key={key}
                      className="icon-tile"
                      aria-label={
                        "Copy " + group.toLowerCase() + " " + name + " SVG"
                      }
                      onClick={(e) => copy(e, name, a)}
                    >
                      <img
                        width={parseInt(size)}
                        height={parseInt(size)}
                        src={url(a)}
                        alt=""
                      />
                      <small>{name}</small>
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
      <div id="icon-options">
        <Choices
          label="Wrapper size"
          values={["12 px", "16 px", "20 px", "24 px", "32 px"]}
          value={size}
          onChange={setSize}
        />
      </div>
      <textarea
        ref={field}
        id="icon-copy-fallback"
        aria-label="SVG markup"
        readOnly
        hidden
      />
    </>
  );
}
const sizes = { Small: 32, Medium: 40, Large: 48, "Extra large": 56 };
export function ProductButton({
  theme = "Light",
  intent = "Primary",
  style = "Solid",
  format = "Label only",
  size = "Medium",
  shape = "Squircle",
  state = "Default",
  onClick,
  children = "Button",
}) {
  const t = tokens[theme === "Light" ? "light10" : "dark10"],
    token = (suffix) => t["brand" + intent + style + suffix];
  const disabled = state === "Disabled",
    busy = state === "Loading",
    icon = format === "Icon only";
  const css = {
    bg: token(disabled ? "DisabledBg" : busy ? "BgActive" : "Bg"),
    fg: token(disabled ? "DisabledColor" : "Color") ?? t.neutralTextPrimary,
    outline: token(disabled ? "DisabledBorder" : "Border"),
    hover: token("BgHover"),
    pressed: token("BgActive"),
    size: sizes[size] + "px",
    radius: shape === "Rounded" ? "999px" : t.borderRadiusRadiusMd + "px",
  };
  return (
    <button
      className={"component-sample" + (icon ? " icon-only" : "")}
      style={Object.fromEntries(
        Object.entries(css).map(([k, v]) => [
          "--demo-" + k,
          v ?? "transparent",
        ]),
      )}
      data-state={state}
      data-style={style}
      disabled={disabled || busy}
      aria-busy={busy}
      aria-label={busy ? "Loading" : icon ? "Search" : undefined}
      onClick={onClick}
    >
      {busy ? (
        <span className="component-spinner" />
      ) : (
        <>
          {format !== "Label only" && (
            <span
              aria-hidden
              style={{
                width: 16,
                height: 16,
                background: "currentColor",
                mask:
                  'url("' +
                  url(icons.Outlined.Search) +
                  '") center/contain no-repeat',
              }}
            />
          )}
          {!icon && children}
        </>
      )}
    </button>
  );
}
const groups = [
  ["theme", "ILMUchat theme", ["Light", "Dark", "Compare"]],
  ["format", "Format", ["Label + icon", "Label only", "Icon only"]],
  ["style", "Style", ["Solid", "Outlined", "Plain", "Soft"]],
  ["intent", "Intent", ["Primary", "Danger"]],
  ["state", "State", ["Default", "Loading", "Disabled"]],
  ["size", "Size", Object.keys(sizes)],
  ["shape", "Shape", ["Squircle", "Rounded"]],
];
export function Buttons() {
  const [options, set] = useState({
      format: "Label + icon",
      style: "Solid",
      intent: "Primary",
      state: "Default",
      size: "Medium",
      shape: "Squircle",
      theme: "Light",
    }),
    [result, say] = useState("");
  return (
    <>
      <div id="button-previews" className="play-previews">
        {(options.theme === "Compare"
          ? ["Light", "Dark"]
          : [options.theme]
        ).map((theme) => {
          const t = tokens[theme === "Light" ? "light10" : "dark10"];
          return (
            <div
              key={theme}
              className="component-stage"
              data-product-theme={theme.toLowerCase()}
              style={{
                backgroundColor: t.neutralBackgroundBgPrimary,
                color: t.neutralTextPrimary,
              }}
            >
              <span className="product-theme-label">ILMUchat {theme}</span>
              <ProductButton
                {...options}
                theme={theme}
                onClick={() => say(theme + " preview activated.")}
              />
            </div>
          );
        })}
      </div>
      <p id="button-result" className="visually-hidden" role="status">
        {result}
      </p>
      <div id="button-options" className="control-grid">
        {groups.map(([key, label, values]) => (
          <Choices
            key={key}
            label={label}
            values={values}
            value={options[key]}
            onChange={(x) => {
              set({ ...options, [key]: x });
              say("");
            }}
          />
        ))}
      </div>
    </>
  );
}
