import { Attachments, Spec, useDialog } from "./Dialogs";
import techImage from "./chip.jpg";
const t = tokens.light10;
const cta = {
  "--demo-bg": t.brandPrimarySolidBg,
  "--demo-fg": t.brandPrimarySolidColor,
  "--demo-hover": t.brandPrimarySolidBgHover,
  "--demo-pressed": t.brandPrimarySolidBgActive,
  "--demo-outline": "transparent",
  "--demo-size": "40px",
  "--demo-radius": t.borderRadiusRadiusMd + "px",
};
import tokens from "./tokens.json";
import { Colors } from "./Colors";
import { Matrix, Toasts } from "./Notifications";
import { Arrangements, usePattern } from "./Cards";
import { Choices } from "./Playground";
import React from "react";
import { pages } from "./Resources";
import { Search } from "./Search";
import { Icons, Buttons } from "./Playground";
import banner from "./banner.svg";
export function PageHome() {
  return (
    <div id={"home"} className={"topic"}>
      <header className={"doc-intro"}>
        <span className={"spectrum"} />
        <h1>{"ILMUchat Design System"}</h1>
        <p className={"lead"}>
          {
            "Explore the foundations, components and conversation patterns behind Malaysia’s AI assistant."
          }
        </p>
        <Search />
        <div id={"quick"}>
          <a href={"#colors"}>
            <i
              style={{
                backgroundImage: "initial",
                backgroundPositionX: "initial",
                backgroundPositionY: "initial",
                backgroundSize: "initial",
                backgroundRepeat: "initial",
                backgroundAttachment: "initial",
                backgroundOrigin: "initial",
                backgroundClip: "initial",
                backgroundColor: "rgb(255, 171, 190)",
              }}
            />
            {"Colors"}
          </a>
          <a href={"#typography"}>
            <i
              style={{
                backgroundImage: "initial",
                backgroundPositionX: "initial",
                backgroundPositionY: "initial",
                backgroundSize: "initial",
                backgroundRepeat: "initial",
                backgroundAttachment: "initial",
                backgroundOrigin: "initial",
                backgroundClip: "initial",
                backgroundColor: "rgb(255, 203, 96)",
              }}
            />
            {"Typography"}
          </a>
          <a href={"#button-actions"}>
            <i
              style={{
                backgroundImage: "initial",
                backgroundPositionX: "initial",
                backgroundPositionY: "initial",
                backgroundSize: "initial",
                backgroundRepeat: "initial",
                backgroundAttachment: "initial",
                backgroundOrigin: "initial",
                backgroundClip: "initial",
                backgroundColor: "rgb(150, 195, 255)",
              }}
            />
            {"Buttons"}
          </a>
          <a href={"#cards"}>
            <i
              style={{
                backgroundImage: "initial",
                backgroundPositionX: "initial",
                backgroundPositionY: "initial",
                backgroundSize: "initial",
                backgroundRepeat: "initial",
                backgroundAttachment: "initial",
                backgroundOrigin: "initial",
                backgroundClip: "initial",
                backgroundColor: "rgb(149, 217, 189)",
              }}
            />
            {"Cards"}
          </a>
          <a href={"#conversation"}>
            <i
              style={{
                backgroundImage: "initial",
                backgroundPositionX: "initial",
                backgroundPositionY: "initial",
                backgroundSize: "initial",
                backgroundRepeat: "initial",
                backgroundAttachment: "initial",
                backgroundOrigin: "initial",
                backgroundClip: "initial",
                backgroundColor: "rgb(87, 148, 253)",
              }}
            />
            {"AI Patterns"}
          </a>
        </div>
      </header>
      {pages.routes}
      <img
        className={"brand-ui-banner"}
        src={banner}
        width={"1796"}
        height={"785"}
        alt={
          "ILMUchat UI kit showing typography, color palette, chat fields, buttons, form controls, icons, and cards."
        }
      />
    </div>
  );
}
export function PagePrinciples() {
  return (
    <div id={"principles"} className={"topic"}>
      <header className={"doc-intro"}>
        <h1>{"Design Principles"}</h1>
      </header>
      <section aria-labelledby={"home-purpose"}>
        <h2 id={"home-purpose"}>{"Why We Built It"}</h2>
        <p>
          {
            "People should feel at home using ILMUchat, whether they’re trying AI for the first time, switching devices or returning to a familiar task. A shared design system helps us make those experiences clear and consistent as the product grows."
          }
        </p>
        <p>
          {
            "Use these principles when planning, designing or reviewing a feature. Ask whether people can tell what to do next, understand what the AI is doing and recognise patterns they’ve used before."
          }
        </p>
      </section>
      <section aria-labelledby={"home-principles"}>
        <h2 id={"home-principles"}>{"Design Principles"}</h2>
        <div className={"principle-list"}>
          <article>
            <h3>{"Simple First"}</h3>
            <p>
              {
                "Keep interactions clear, uncluttered and easy to understand. Reduce friction for first-time AI users, older adults and people unfamiliar with advanced technology."
              }
            </p>
          </article>
          <article>
            <h3>{"Guided, Not Overwhelming"}</h3>
            <p>
              {
                "Offer help when people need it. Use short explanations and timely hints so they can stay in control."
              }
            </p>
          </article>
          <article>
            <h3>{"Local, Respectful & Culturally Aware"}</h3>
            <p>
              {
                "Use examples, flows and language that feel familiar to Malaysians. Design with care for local norms, sensitivities and diversity."
              }
            </p>
          </article>
          <article>
            <h3>{"Transparent AI"}</h3>
            <p>
              {
                "Show what the AI is doing and why. Clear loading states, citations and sources help people understand what’s happening and assess the answer."
              }
            </p>
          </article>
          <article>
            <h3>{"Consistent Across Every Screen"}</h3>
            <p>
              {
                "Reuse the same interaction patterns across web and mobile, from chat to settings, so people can carry what they’ve learned from one screen to the next."
              }
            </p>
          </article>
          <article>
            <h3>{"Designed for Growth"}</h3>
            <p>
              {
                "Use reusable components, predictable patterns and flexible layouts so teams can add features and content without rebuilding familiar experiences."
              }
            </p>
          </article>
          <article>
            <h3>{"Human-Friendly and Empathetic"}</h3>
            <p>
              {
                "Keep notifications, confirmations and empty states warm, concise and reassuring. Use everyday words that make the next step clear."
              }
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
export function PageColors() {
  return (
    <div id={"colors"} className={"topic"}>
      <header className={"doc-intro"}>
        <h1>{"Colors"}</h1>
        <p className={"lead"}>
          {
            "Semantic colors describe a UI role. Primitive colors provide the base swatches. Button variants and states have their own component tokens."
          }
        </p>
      </header>
      <section
        className={"token-layers"}
        aria-labelledby={"token-layers-title"}
      >
        <h2 id={"token-layers-title"}>{"How Color Tokens Fit Together"}</h2>
        <p>
          {
            "Primitives hold raw palette values. Semantic aliases give those values a job. Create a component token only when a shared semantic role cannot describe the component’s need."
          }
        </p>
        <div className={"token-layer-grid"}>
          <article>
            <h3>{"Primitive"}</h3>
            <p>{"A named shade in the base palette."}</p>
            <code>{"palette/neutral/900"}</code>
          </article>
          <article>
            <h3>{"Semantic"}</h3>
            <p>
              {
                "A role such as Danger, Success or Warning. Each theme can point that role to a different shade."
              }
            </p>
            <code>{"color/text/primary"}</code>
          </article>
          <article>
            <h3>{"Component"}</h3>
            <p>
              {
                "A component-specific decision, such as a destructive button hover, when a semantic alias alone is too broad."
              }
            </p>
            <code>{"button/primary/solid/bg/hover"}</code>
          </article>
        </div>
      </section>
      <section aria-labelledby={"color-reference"}>
        <h2 id={"color-reference"}>{"Color Reference"}</h2>
        <Colors />
      </section>
    </div>
  );
}
export function PageTypography() {
  const [text, setText] = React.useState(
      "The quick brown fox jumps over the lazy dog.",
    ),
    [size, setSize] = React.useState(24),
    [leading, setLeading] = React.useState(1.2),
    [weight, setWeight] = React.useState("400");
  return (
    <div id={"typography"} className={"topic"}>
      <header className={"doc-intro"}>
        <h1>{"Typography"}</h1>
        <p className={"lead"}>
          {
            "Explore the Noto Sans typeface and sizes specified in the ILMUchat export."
          }
        </p>
      </header>
      <section>
        <h2>{"Type Tester"}</h2>
        <div className={"type-lab"}>
          <p
            id="tester-preview"
            className="type-preview"
            style={{ fontSize: size, lineHeight: leading, fontWeight: weight }}
          >
            {text}
          </p>
          <label htmlFor={"specimen-text"}>{"Sample text"}</label>
          <textarea
            id={"specimen-text"}
            rows={"2"}
            maxLength={"600"}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className={"type-lab-controls"}>
            <fieldset className={"choice-set"} id={"tester-weight"}>
              <legend>{"Weight"}</legend>
              <button
                type={"button"}
                value="400"
                aria-pressed={weight === "400"}
                onClick={() => setWeight("400")}
              >
                {"Regular"}
              </button>
              <button
                type={"button"}
                value="500"
                aria-pressed={weight === "500"}
                onClick={() => setWeight("500")}
              >
                {"Medium"}
              </button>
              <button
                type={"button"}
                value="600"
                aria-pressed={weight === "600"}
                onClick={() => setWeight("600")}
              >
                {"Semibold"}
              </button>
              <button
                type={"button"}
                value="700"
                aria-pressed={weight === "700"}
                onClick={() => setWeight("700")}
              >
                {"Bold"}
              </button>
            </fieldset>
          </div>
          <div className={"type-ranges"}>
            <label>
              {"Size "}
              <output id={"tester-size-value"}>{size} px</output>
              <input
                id={"tester-size"}
                type={"range"}
                min={"12"}
                max={"96"}
                value={size}
                onChange={(e) => setSize(+e.target.value)}
              />
            </label>
            <label>
              {"Line height "}
              <output id={"tester-leading-value"}>{leading}</output>
              <input
                id={"tester-leading"}
                type={"range"}
                min={"1"}
                max={"2"}
                step={".05"}
                value={leading}
                onChange={(e) => setLeading(+e.target.value)}
              />
            </label>
          </div>
        </div>
      </section>
      <section id={"type-scale"}>
        <h2>{"Type Scale"}</h2>
        <p>{"Sizes from the ILMUchat export, previewed in Noto Sans."}</p>
        <ul id="type-sizes" className="type-sizes">
          {Object.entries(tokens.light10)
            .filter(([name]) => name.startsWith("fontFontSize"))
            .sort((a, b) => b[1] - a[1])
            .map(([name, value]) => (
              <li key={name}>
                <code>
                  {name.slice("fontFontSize".length).toUpperCase()} / {value} px
                </code>
                <span style={{ fontSize: value }}>
                  The quick brown fox jumps
                </span>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
export function PageSpacing() {
  return (
    <div id={"spacing"} className={"topic"}>
      <header className={"doc-intro"}>
        <h1>{"Spacing & Radii"}</h1>
        <p className={"lead"}>
          {
            "Compare corresponding token steps across base sizes, padding, margins, heights, and corner radii."
          }
        </p>
      </header>
      <section aria-labelledby={"spacing-reference"}>
        <h2 id={"spacing-reference"}>{"Token scale"}</h2>
        <div
          className={"palette-scroll"}
          role={"region"}
          aria-label={"Spacing matrix, scrollable horizontally"}
          tabIndex={"0"}
        >
          <table className={"palette-matrix measure-matrix"}>
            <caption>{"Available sizes by token family"}</caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Step"}</th>
                <th scope={"col"}>{"Base size"}</th>
                <th scope={"col"}>{"Padding"}</th>
                <th scope={"col"}>{"Margin"}</th>
                <th scope={"col"}>{"Height"}</th>
                <th scope={"col"}>{"Radius"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"2XS"}</th>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "4px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"4 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "4px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"4 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "4px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"4 px"}</small>
                </td>
                <td>{"—"}</td>
                <td>{"—"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"XS"}</th>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "8px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"8 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "8px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"8 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "8px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"8 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "16px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"16 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-radius"}
                    style={{ "--size": "4px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"4 px"}</small>
                </td>
              </tr>
              <tr>
                <th scope={"row"}>{"SM"}</th>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "12px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"12 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "12px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"12 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "12px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"12 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "24px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"24 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-radius"}
                    style={{ "--size": "8px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"8 px"}</small>
                </td>
              </tr>
              <tr>
                <th scope={"row"}>{"MD"}</th>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "16px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"16 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "16px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"16 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "16px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"16 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "32px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"32 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-radius"}
                    style={{ "--size": "12px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"12 px"}</small>
                </td>
              </tr>
              <tr>
                <th scope={"row"}>{"LG"}</th>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "20px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"20 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "20px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"20 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "20px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"20 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "40px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"40 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-radius"}
                    style={{ "--size": "20px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"20 px"}</small>
                </td>
              </tr>
              <tr>
                <th scope={"row"}>{"XL"}</th>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "24px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"24 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "24px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"24 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "24px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"24 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "48px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"48 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-radius"}
                    style={{ "--size": "24px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"24 px"}</small>
                </td>
              </tr>
              <tr>
                <th scope={"row"}>{"2XL"}</th>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "32px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"32 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "32px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"32 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "32px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"32 px"}</small>
                </td>
                <td>{"—"}</td>
                <td>
                  <i
                    className={"measure-radius"}
                    style={{ "--size": "36px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"36 px"}</small>
                </td>
              </tr>
              <tr>
                <th scope={"row"}>{"3XL"}</th>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "40px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"40 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "40px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"40 px"}</small>
                </td>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "40px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"40 px"}</small>
                </td>
                <td>{"—"}</td>
                <td>
                  <i
                    className={"measure-radius"}
                    style={{ "--size": "40px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"40 px"}</small>
                </td>
              </tr>
              <tr>
                <th scope={"row"}>{"4XL"}</th>
                <td>
                  <i
                    className={"measure-bar"}
                    style={{ "--size": "48px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"48 px"}</small>
                </td>
                <td>{"—"}</td>
                <td>{"—"}</td>
                <td>{"—"}</td>
                <td>{"—"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Round"}</th>
                <td>{"—"}</td>
                <td>{"—"}</td>
                <td>{"—"}</td>
                <td>{"—"}</td>
                <td>
                  <i
                    className={"measure-radius"}
                    style={{ "--size": "100px" }}
                    aria-hidden={"true"}
                  />
                  <small>{"100 px"}</small>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          {
            "Values are in pixels. A dash indicates that the export has no token at that step."
          }
        </p>
      </section>
      <section aria-labelledby={"radius-guide"}>
        <h2 id={"radius-guide"}>{"How to Calculate Nested Corner Radii"}</h2>
        <p>
          {
            "When two rounded rectangles are nested with an even inset, add that inset to the inner radius so both corners share the same centre."
          }
        </p>
        <p className={"radius-formula"}>
          <strong>{"Outer radius = inner radius + inset"}</strong>
          <br />
          {
            "For an 8 px inset and a 16 px inner radius, use a 24 px outer radius."
          }
        </p>
        <figure className={"radius-guide"}>
          <svg
            viewBox={"0 0 520 278"}
            role={"img"}
            aria-labelledby={"radius-image-title radius-image-desc"}
            xmlns={"http://www.w3.org/2000/svg"}
          >
            <title id={"radius-image-title"}>
              {"Equal versus concentric corner radii"}
            </title>
            <desc id={"radius-image-desc"}>
              {
                "On the left, two 16 pixel curves with an 8 pixel inset have different centres. On the right, a 24 pixel outer curve and 16 pixel inner curve share a centre."
              }
            </desc>
            <rect width={"520"} height={"278"} rx={"14"} fill={"#f4f6f9"} />
            <path d={"M260 22V256"} stroke={"#d8dfe7"} />
            <g
              fontFamily={"Inter, sans-serif"}
              fontSize={"15"}
              fill={"#252c35"}
            >
              <text x={"24"} y={"38"} fontWeight={"700"}>
                {"Same radius"}
              </text>
              <text x={"282"} y={"38"} fontWeight={"700"}>
                {"Concentric corners"}
              </text>
              <text x={"24"} y={"61"}>
                {"16 px outer + 8 px inset"}
              </text>
              <text x={"282"} y={"61"}>
                {"24 px outer + 8 px inset"}
              </text>
            </g>
            <g fill={"none"} strokeWidth={"3"}>
              <path
                d={"M36 220V146 A48 48 0 0 1 84 98 H223"}
                stroke={"#a83447"}
              />
              <path
                d={"M60 220V170 A48 48 0 0 1 108 122 H223"}
                stroke={"#607388"}
              />
              <path
                d={"M294 220V170 A72 72 0 0 1 366 98 H483"}
                stroke={"#247553"}
              />
              <path
                d={"M318 220V170 A48 48 0 0 1 366 122 H483"}
                stroke={"#607388"}
              />
            </g>
            <g stroke={"#607388"} strokeDasharray={"4 4"} fill={"none"}>
              <path d={"M84 98V146H36M108 122V170H60"} />
              <path d={"M366 98V170H294"} />
            </g>
            <g fill={"#607388"}>
              <circle cx={"84"} cy={"146"} r={"4"} />
              <circle cx={"108"} cy={"170"} r={"4"} />
              <circle cx={"366"} cy={"170"} r={"4"} />
            </g>
            <g
              fontFamily={"Inter, sans-serif"}
              fontSize={"15"}
              fill={"#252c35"}
            >
              <text x={"130"} y={"167"}>
                {"16 px inner"}
              </text>
              <text x={"386"} y={"167"}>
                {"16 px inner"}
              </text>
              <text x={"24"} y={"250"}>
                {"Different centres"}
              </text>
              <text x={"282"} y={"250"}>
                {"Shared centre"}
              </text>
            </g>
          </svg>
          <figcaption>
            {
              "Measure the inset between the two visible edges. With no border between those edges, the inset is the padding."
            }
          </figcaption>
        </figure>
      </section>
    </div>
  );
}
export function PageNaming() {
  return (
    <div id={"naming"} className={"topic"}>
      <header className={"doc-intro"}>
        <h1>{"Naming Conventions"}</h1>
        <p className={"lead"}>
          {
            "Use a predictable name so designers and developers can tell what a token is for before looking up its value."
          }
        </p>
      </header>
      <section aria-labelledby={"naming-grammar"}>
        <h2 id={"naming-grammar"}>{"Read from General to Specific"}</h2>
        <p>
          {
            "Use lowercase slash-separated paths. Use hyphens within a segment when it contains more than one word. Start with the token family, then narrow to its role or property. Put a scale step or interaction state at the end when it applies."
          }
        </p>
        <p className={"layer-example"}>
          <code>{"button"}</code>
          {" / "}
          <code>{"primary"}</code>
          {" / "}
          <code>{"solid"}</code>
          {" / "}
          <code>{"bg"}</code>
          {" / "}
          <code>{"hover"}</code>
        </p>
        <p>
          {
            "Read this as the hover background for a primary solid button. Use a component path when a shared role needs a component-specific treatment."
          }
        </p>
      </section>
      <section aria-labelledby={"naming-examples"}>
        <h2 id={"naming-examples"}>{"Patterns by Foundation"}</h2>
        <p>
          {
            "Color examples use the paths shown in Colors. Typography, spacing, and radius examples are proposed paths for the values in Foundations."
          }
        </p>
        <div
          className={"palette-scroll"}
          tabIndex={"0"}
          role={"region"}
          aria-label={"Naming examples by foundation"}
        >
          <table className={"palette-matrix naming-matrix"}>
            <caption>{"Token patterns and examples"}</caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Foundation"}</th>
                <th scope={"col"}>{"Pattern"}</th>
                <th scope={"col"}>{"Example"}</th>
                <th scope={"col"}>{"Meaning"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Primitive color"}</th>
                <td>
                  <code>{"palette/{family}/{shade}"}</code>
                </td>
                <td>
                  <code>{"palette/neutral/900"}</code>
                </td>
                <td>{"A specific shade in the neutral ramp"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Brand color"}</th>
                <td>
                  <code>{"brand/{family}/{shade}"}</code>
                </td>
                <td>
                  <code>{"brand/blue/light"}</code>
                </td>
                <td>{"A shade in the blue, red or yellow brand family"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Semantic color"}</th>
                <td>
                  <code>{"color/{role-group}/{role}"}</code>
                </td>
                <td>
                  <code>{"color/text/primary"}</code>
                </td>
                <td>{"Main text in either theme"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Component color"}</th>
                <td>
                  <code>{"{component}/{variant}/{type}/{part}/{state}"}</code>
                </td>
                <td>
                  <code>{"button/primary/solid/bg/hover"}</code>
                </td>
                <td>{"Primary solid button background on hover"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Font family"}</th>
                <td>
                  <code>{"type/family/{role}"}</code>
                </td>
                <td>
                  <code>{"type/family/header"}</code>
                </td>
                <td>{"Noto Sans for ILMUchat headings"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Font size"}</th>
                <td>
                  <code>{"type/size/{step}"}</code>
                </td>
                <td>
                  <code>{"type/size/md"}</code>
                </td>
                <td>{"16 px"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Line height"}</th>
                <td>
                  <code>{"type/line-height/{step}"}</code>
                </td>
                <td>
                  <code>{"type/line-height/md"}</code>
                </td>
                <td>{"24 px"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Base size"}</th>
                <td>
                  <code>{"size/base/{step}"}</code>
                </td>
                <td>
                  <code>{"size/base/2xs"}</code>
                </td>
                <td>{"4 px"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Padding and margin"}</th>
                <td>
                  <code>{"space/{property}/{step}"}</code>
                </td>
                <td>
                  <code>{"space/padding/md"}</code>
                </td>
                <td>{"16 px of padding"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Height"}</th>
                <td>
                  <code>{"size/height/{step}"}</code>
                </td>
                <td>
                  <code>{"size/height/md"}</code>
                </td>
                <td>{"The medium height in the size matrix"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Corner radius"}</th>
                <td>
                  <code>{"radius/{step}"}</code>
                </td>
                <td>
                  <code>{"radius/md"}</code>
                </td>
                <td>{"12 px corners"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby={"naming-rules"}>
        <h2 id={"naming-rules"}>{"Keep Names Stable"}</h2>
        <ul>
          <li>
            {
              "Give semantic tokens a role that still makes sense when its value changes. Keep the same role name in Light and Dark."
            }
          </li>
          <li>
            {"Read size labels within their own scale. "}
            <code>{"md"}</code>
            {
              " means the medium step for that property, so size, line height, and radius can each have a different value."
            }
          </li>
          <li>
            {"Omit the state segment for a default component color. Use "}
            <code>{"hover"}</code>
            {", "}
            <code>{"pressed"}</code>
            {", and "}
            <code>{"disabled"}</code>
            {" consistently for the interaction states."}
          </li>
        </ul>
      </section>
    </div>
  );
}
export function PageButtonActions() {
  return (
    <div className={"topic component-topic"} id={"button-actions"}>
      <header className={"doc-intro"}>
        <h1>{"Icons, Buttons & Actions"}</h1>
      </header>
      <section>
        <h2>{"Icons"}</h2>
        <aside className={"usage-tip"}>
          <strong>{"When to Use"}</strong>
          <p>
            {
              "Use icons for familiar actions and indicators. Add a label when the icon alone could be ambiguous."
            }
          </p>
        </aside>
        <p>{"Choose a wrapper size. Select an icon to copy its SVG."}</p>
        <Icons />
      </section>
      <section>
        <h2>{"Buttons"}</h2>
        <aside className={"usage-tip"}>
          <strong>{"When to Use"}</strong>
          <p>
            {
              "Use a labelled button for a clear action. Reserve danger styling for destructive actions."
            }
          </p>
        </aside>
        <div className={"component-lab"} aria-label={"Button playground"}>
          <p className={"playground-theme-note"}>
            {
              "This preview uses ILMUchat’s theme. The header switch changes the documentation theme."
            }
          </p>
          <Buttons />
        </div>
      </section>
    </div>
  );
}
export function PageCards() {
  const { open } = useDialog();
  const { stage, pattern, loading, refresh, choose, overlay } = usePattern();
  return (
    <div className={"topic component-topic"} id={"cards"}>
      <header className={"doc-intro"}>
        <h1>{"Cards & Tiles"}</h1>
      </header>
      <section aria-labelledby={"card-anatomy"}>
        <h2 id={"card-anatomy"}>{"Card Anatomy"}</h2>
        <div className={"anatomy-demo"}>
          <div className={"anatomy-frame"}>
            <div className={"anatomy-card-wrap"}>
              <article className={"anatomy-card"}>
                <div className={"anatomy-media"}>
                  <img
                    className={"demo-tech-image"}
                    src={techImage}
                    alt={"Circuit board close-up"}
                  />
                </div>
                <div className={"anatomy-body"}>
                  <h3>{"Project Brief"}</h3>
                  <p className={"anatomy-meta"}>{"PDF · 1 page"}</p>
                  <p>{"Goals, milestones and next steps for the project."}</p>
                  <div className={"anatomy-actions"}>
                    <button
                      type={"button"}
                      className={"component-sample product-card-cta"}
                      style={cta}
                      data-state={"Default"}
                      data-preview={"file"}
                      onClick={() => open("file")}
                    >
                      {"View brief"}
                    </button>
                  </div>
                </div>
              </article>
              <span
                className={"anatomy-pin pin-left label-container"}
                aria-hidden={"true"}
              >
                {"1"}
              </span>
              <span
                className={"anatomy-pin pin-right label-image"}
                aria-hidden={"true"}
              >
                {"2"}
              </span>
              <span
                className={"anatomy-pin pin-right label-button"}
                aria-hidden={"true"}
              >
                {"3"}
              </span>
              <span
                className={"anatomy-pin pin-left label-support"}
                aria-hidden={"true"}
              >
                {"4"}
              </span>
              <span
                className={"anatomy-pin pin-left label-subhead"}
                aria-hidden={"true"}
              >
                {"5"}
              </span>
              <span
                className={"anatomy-pin pin-left label-headline"}
                aria-hidden={"true"}
              >
                {"6"}
              </span>
            </div>
          </div>
          <ol className={"anatomy-key"}>
            <li>
              <strong>{"Container"}</strong>
              <span>{"Groups related content and actions."}</span>
            </li>
            <li>
              <strong>{"Image"}</strong>
              <span>{"Helps people recognise what they’re opening."}</span>
            </li>
            <li>
              <strong>{"Button"}</strong>
              <span>{"Labels the next step."}</span>
            </li>
            <li>
              <strong>{"Supporting text"}</strong>
              <span>{"Explains what the item contains."}</span>
            </li>
            <li>
              <strong>{"Subhead"}</strong>
              <span>{"Adds context such as file type or date."}</span>
            </li>
            <li>
              <strong>{"Headline"}</strong>
              <span>{"Names the item or topic."}</span>
            </li>
          </ol>
        </div>
      </section>
      <section>
        <h2>{"Card Patterns"}</h2>
        <aside className={"usage-tip"}>
          <strong>{"When to Use"}</strong>
          <p>
            {
              "Use cards to group related information or give an item its own action. Use a skeleton while the card content loads."
            }
          </p>
        </aside>
        <div className={"pattern-demo"}>
          <div
            className={"pattern-stage"}
            id={"card-pattern-stage"}
            role={"region"}
            aria-label={"Card pattern preview"}
            ref={stage}
            data-loading={loading ? "" : undefined}
            aria-busy={loading}
          >
            <div
              className={"pattern-pane"}
              data-pattern={"Basic Card"}
              hidden={pattern !== "Basic Card"}
              inert={loading}
            >
              <article className={"pattern-card pattern-item pattern-basic"}>
                <div className={"pattern-copy"}>
                  <h3>{"Project Notes"}</h3>
                  <p>{"Keep decisions and next steps together."}</p>
                </div>
              </article>
            </div>
            <div
              className={"pattern-pane"}
              data-pattern={"Image Card"}
              hidden={pattern !== "Image Card"}
              inert={loading}
            >
              <button
                type={"button"}
                className={"pattern-card pattern-item bento-trigger"}
                data-preview={"image"}
                onClick={() => open("image")}
              >
                <span className={"pattern-media"}>
                  <img className={"demo-tech-image"} src={techImage} alt={""} />
                </span>
                <span className={"pattern-copy"}>
                  <strong>{"Circuit board close-up"}</strong>
                  <span>{"A look at copper traces."}</span>
                  <span className={"bento-link"}>{"View image"}</span>
                </span>
              </button>
            </div>
            <div
              className={"pattern-pane"}
              data-pattern={"Full Image Card"}
              hidden={pattern !== "Full Image Card"}
              inert={loading}
            >
              <button
                type={"button"}
                className={
                  "pattern-card pattern-item pattern-full bento-trigger"
                }
                data-preview={"image"}
                onClick={() => open("image")}
              >
                <span className={"pattern-media"}>
                  <img className={"demo-tech-image"} src={techImage} alt={""} />
                </span>
                <span className={"pattern-copy"}>
                  <strong>{"Inside a microchip"}</strong>
                  <span>{"View image"}</span>
                </span>
              </button>
            </div>
            <div
              className={"pattern-pane"}
              data-pattern={"Video Card"}
              hidden={pattern !== "Video Card"}
              inert={loading}
            >
              <button
                type={"button"}
                className={"pattern-card pattern-item bento-trigger"}
                data-preview={"video"}
                onClick={() => open("video")}
              >
                <span className={"pattern-media"}>
                  <img className={"demo-tech-image"} src={techImage} alt={""} />
                  <span className={"media-play"} aria-hidden={"true"}>
                    {"▶"}
                  </span>
                </span>
                <span className={"pattern-copy"}>
                  <strong>{"Signal flow"}</strong>
                  <span>{"A look at signal flow."}</span>
                  <span className={"bento-link"}>{"Play video · 4 sec"}</span>
                </span>
              </button>
            </div>
            <div
              className={"pattern-pane"}
              data-pattern={"Action Card"}
              hidden={pattern !== "Action Card"}
              inert={loading}
            >
              <article className={"pattern-card pattern-item"}>
                <div className={"pattern-copy"}>
                  <h3>{"Project Brief"}</h3>
                  <p>{"Review the goals and next steps before kickoff."}</p>
                </div>
                <footer>
                  <button
                    className={"component-sample product-card-cta"}
                    style={cta}
                    data-state={"Default"}
                    type={"button"}
                    data-preview={"file"}
                    onClick={() => open("file")}
                  >
                    {"View brief"}
                  </button>
                </footer>
              </article>
            </div>
            {overlay}
          </div>
          <div className={"pattern-controls"}>
            <div id="card-pattern-options">
              <Choices
                label="Card pattern"
                value={pattern}
                onChange={choose}
                values={[
                  "Basic Card",
                  "Image Card",
                  "Full Image Card",
                  "Video Card",
                  "Action Card",
                ]}
              />
            </div>
            <div className={"loading-control"}>
              <strong>{"Loading Demo"}</strong>
              <button
                type={"button"}
                onClick={refresh}
                id={"toggle-skeleton"}
                className={"component-action secondary"}
              >
                {"Refresh"}
              </button>
            </div>
          </div>
        </div>
        <p id="skeleton-status" className="visually-hidden" role="status">
          {loading ? "Loading card." : "Card ready."}
        </p>
      </section>
      <section aria-labelledby={"card-arrangements"}>
        <h2 id={"card-arrangements"}>{"Card Arrangements"}</h2>
        <p>
          {
            "Switch between Grid, Staggered, Vertical List, and Horizontal List."
          }
        </p>
        <div className={"pattern-demo arrangement-demo"}>
          <Arrangements />
        </div>
      </section>
    </div>
  );
}
export function PageModalsDialogs() {
  const { open, result } = useDialog();
  return (
    <div className={"topic component-topic"} id={"modals-dialogs"}>
      <header className={"doc-intro"}>
        <h1>{"Modals & Dialogs"}</h1>
      </header>
      <section aria-labelledby={"dialog-patterns"}>
        <h2 id={"dialog-patterns"}>{"Dialog Patterns"}</h2>
        <aside className={"usage-tip"}>
          <strong>{"When to Use"}</strong>
          <p>
            {
              "Use a modal for a decision, focused task or short form that needs attention before the user returns to chat."
            }
          </p>
        </aside>
        <div className={"two-up"} id={"modal-examples"}>
          <article>
            <h3>{"Confirmation"}</h3>
            <Spec kind="confirm" />
            <button
              type={"button"}
              className={"component-action secondary"}
              data-dialog={"confirm"}
              onClick={() => open("confirm")}
            >
              {"Try confirmation"}
            </button>
          </article>
          <article>
            <h3>{"Destructive Action"}</h3>
            <Spec kind="delete" />
            <button
              type={"button"}
              className={"component-action secondary"}
              data-dialog={"delete"}
              onClick={() => open("delete")}
            >
              {"Try delete dialog"}
            </button>
          </article>
          <article>
            <h3>{"Paginated Dialog"}</h3>
            <Spec kind="pages" />
            <button
              type={"button"}
              className={"component-action secondary"}
              data-dialog={"pages"}
              onClick={() => open("pages")}
            >
              {"Try pagination"}
            </button>
          </article>
          <article>
            <h3>{"Settings Dialog"}</h3>
            <Spec kind="settings" />
            <button
              type={"button"}
              className={"component-action secondary"}
              data-dialog={"settings"}
              onClick={() => open("settings")}
            >
              {"Try settings"}
            </button>
          </article>
          <article>
            <h3>{"Report Conversation"}</h3>
            <Spec kind="report" />
            <button
              type={"button"}
              className={"component-action secondary"}
              data-dialog={"report"}
              onClick={() => open("report")}
            >
              {"Try report form"}
            </button>
          </article>
        </div>
        <p id="modal-result" role="status">
          {result}
        </p>
      </section>
      <section>
        <h2>{"Attachments"}</h2>
        <aside className={"usage-tip"}>
          <strong>{"When to Use"}</strong>
          <p>
            {"Use attachment cards to preview or remove a file before sending."}
          </p>
        </aside>
        <Attachments />
      </section>
    </div>
  );
}
export function PageToastsNotifications() {
  return (
    <div className={"topic component-topic"} id={"toasts-notifications"}>
      <header className={"doc-intro"}>
        <h1>{"Toasts & Notifications"}</h1>
      </header>
      <section>
        <h2>{"Notification Variants"}</h2>
        <aside className={"usage-tip"}>
          <strong>{"When to Use"}</strong>
          <p>
            {
              "Use a toast for brief feedback after an action. Use an inline banner for feedback tied to a section or a message that needs to stay visible."
            }
          </p>
        </aside>
        <Matrix />
      </section>
      <section aria-labelledby={"notification-playground"}>
        <h2 id={"notification-playground"}>{"Playground"}</h2>
        <Toasts />
      </section>
    </div>
  );
}
export function PageConversation() {
  return (
    <div className={"topic"} id={"conversation"}>
      {pages.conversation}
    </div>
  );
}
export function PageImplementation() {
  return (
    <div className={"topic"} id={"implementation"}>
      {pages.implementation}
    </div>
  );
}
export function PageAccessibility() {
  return (
    <div className={"topic"} id={"accessibility"}>
      {pages.accessibility}
    </div>
  );
}
export function PageChanges() {
  return (
    <div className={"topic"} id={"changes"}>
      {pages.changes}
    </div>
  );
}
export function Pages() {
  return (
    <main id="content" tabIndex={-1}>
      <PageHome />
      <PagePrinciples />
      <PageColors />
      <PageTypography />
      <PageSpacing />
      <PageNaming />
      <PageButtonActions />
      <PageCards />
      <PageModalsDialogs />
      <PageToastsNotifications />
      <PageConversation />
      <PageImplementation />
      <PageAccessibility />
      <PageChanges />
    </main>
  );
}
