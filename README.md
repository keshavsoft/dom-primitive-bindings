# dom-primitive-bindings

> **Browser-native, declarative, single-listener container event delegation.**  
> One `bindings.json` file. One `actions.js` file. One function call. Done.

[![npm version](https://img.shields.io/npm/v/dom-primitive-bindings.svg?style=flat-square)](https://www.npmjs.com/package/dom-primitive-bindings)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

---

## 📦 NPM

```bash
npm install dom-primitive-bindings
```

🔗 **[npmjs.com/package/dom-primitive-bindings](https://www.npmjs.com/package/dom-primitive-bindings)**

---

## 📖 Documentation

The full story — why this exists, how it works, and every architectural decision — lives in the [`docs/`](./docs/) folder:

| Chapter | File | What you'll learn |
| :--- | :--- | :--- |
| Why | [docs/why/index.html](./docs/why/index.html) | The memory-leak and index-fragility traps of per-element listeners |
| How | [docs/how/index.html](./docs/how/index.html) | The delegation epiphany: one container, one listener, event bubbling |
| Declarative | [docs/declarative/index.html](./docs/declarative/index.html) | Why JSON instructions make wiring human-readable and self-documenting |
| Architecture | [docs/architecture.md](./docs/architecture.md) | The 4-stage internal pipeline: guards → prepare → listeners → dispatch |
| Binding Spec | [docs/binding-spec.md](./docs/binding-spec.md) | Complete binding object schema reference |

Also explore the [`docs/stories/`](./docs/stories/) folder for the full chapter-by-chapter evolution narrative.

---

## 🎯 What This Package Does (and What It Doesn't)

**`dom-primitive-bindings` is the Wiring Layer.**

It answers one question: *"Which action handler should run when this event fires?"*

It does **not**:
- Manipulate the DOM
- Extract data from DOM elements
- Know which specific button inside a row was clicked

Those responsibilities belong to its siblings:

```text
[ User Action ]
      │
      ▼
┌─────────────────────────────────────┐
│       dom-primitive-bindings        │  ← YOU ARE HERE
│  • Attaches 1 listener per event    │  Wiring Layer
│  • Matches bubbling target          │
│  • Calls named action handler       │
└──────────────┬──────────────────────┘
               │  raw event →
               ▼
┌─────────────────────────────────────┐
│      dom-primitive-controller       │  Identification Layer
│  Finds the .ks-control that fired   │  npm: dom-primitive-controller
└──────────────┬──────────────────────┘
               │  matched element →
               ▼
┌─────────────────────────────────────┐
│        dom-primitive-engine         │  Extraction Layer
│  Runs instructions → returns JSON   │  npm: dom-primitive-engine
└─────────────────────────────────────┘
```

---

## ⚡ Quick Start — The 3-File Standard

Every usage of `dom-primitive-bindings` follows the same three-file pattern:

### 1. `bindings.json` — the Blueprint

Declare which event types exist and which handler they call. Nothing else.

```json
[
  { "event": "click",   "action": "handleClick"   },
  { "event": "input",   "action": "handleInput"   },
  { "event": "keydown", "action": "handleKeydown" }
]
```

### 2. `actions.js` — the Behaviour

Export a plain object whose keys match the action names in `bindings.json`.

```javascript
export const actions = {
  handleClick:   (event) => { /* ... */ },
  handleInput:   (event) => { /* ... */ },
  handleKeydown: (event) => { /* ... */ }
};

export default actions;
```

### 3. `index.js` — the Wiring

One import, one call.

```javascript
import bindings from "./bindings.json" with { type: "json" };
import actions  from "./actions.js";
import { bindEvents } from "dom-primitive-bindings";

bindEvents("table-container", bindings, actions);
// ↑ Now all three event types are delegated. Forever. No re-wiring on re-render.
```

---

## 🏗️ Internal Architecture

`bindEvents` runs four sequential, single-responsibility stages:

```
bindEvents(containerId, bindings, actions)
         │
         ├── guards/     Validates: container element exists, bindings is Array,
         │               actions is Object. Throws early with clear message if not.
         │
         ├── prepare/    Groups bindings by event type into a Map<string, binding[]>.
         │               Links each action key to its handler function.
         │
         ├── listeners/  Attaches exactly ONE addEventListener per unique event type
         │               to the container element.
         │
         └── dispatch/   On each event: calls closest(selector) to match the target,
                         then invokes actions[name](event, matchedElement).
```

Each stage lives in its own folder with an `index.js` public gateway — no stage imports across its sibling boundaries.

---

## 🌐 Browser CDN (Zero Install)

```html
<!-- Latest -->
<script type="module" src="https://keshavsoft.github.io/dom-primitive-bindings/dist/min.js"></script>

<!-- Pinned v7 -->
<script type="module" src="https://keshavsoft.github.io/dom-primitive-bindings/dist/v7/min.js"></script>
```

```javascript
// ES Module import
import { bindEvents } from "https://keshavsoft.github.io/dom-primitive-bindings/dist/v7/min.js";
```

---

## 🔗 Related Packages

| Package | Role | NPM |
| :--- | :--- | :--- |
| **dom-primitive-bindings** ← *this* | Wiring Layer | [npmjs.com/package/dom-primitive-bindings](https://www.npmjs.com/package/dom-primitive-bindings) |
| dom-primitive-controller | Identification Layer | [npmjs.com/package/dom-primitive-controller](https://www.npmjs.com/package/dom-primitive-controller) |
| dom-primitive-engine | Extraction Layer | [npmjs.com/package/dom-primitive-engine](https://www.npmjs.com/package/dom-primitive-engine) |

---

## 📄 License

MIT © KeshavSoft
