import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Registry parts build keyboard, pointer, focus, drag and shortcut handling
// from UI SDK behaviours (see AGENTS.md). A raw handler is an exception: add
// `// eslint-disable-next-line no-restricted-syntax -- <the behaviour it feeds>`.
const INPUT_EVENTS =
  "^on(Key(Down|Up)|Pointer(Down|Move|Up)|Mouse(Down|Move|Up)|Touch(Start|Move|End)|Drag(Start|Enter|Over|Leave|End)?|Drop|BeforeInput|Paste)(Capture)?$";
const rawInput = "Build it from a UI SDK behaviour (AGENTS.md), or say which one this handler feeds in an eslint-disable comment.";

const registryChecks = [
  {
    selector: `JSXAttribute[name.name=/${INPUT_EVENTS}/]:not([value.expression.type='Identifier'])`,
    message: `Hand-written input handler. ${rawInput}`,
  },
  {
    selector: `Property[key.name=/${INPUT_EVENTS}/][value.type=/FunctionExpression$/]`,
    message: `Hand-written input handler. ${rawInput}`,
  },
  {
    // shadcn's tailwind.css makes `data-selected:` match only ="true";
    // UI SDK writes data-selected="" (presence).
    selector: "Literal[value=/(^|\\s|:)data-selected:/]",
    message: "UI SDK sets data-selected=\"\", which shadcn's `data-selected:` variant skips. Use `data-[selected]:`.",
  },
  {
    selector: "CallExpression[callee.property.name='addEventListener'][arguments.0.value=/^(key|pointer|mouse|touch|drag|drop|beforeinput$|paste$)/]",
    message: `Raw input listener. ${rawInput}`,
  },
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["registry/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...registryChecks,
      ],
    },
  },
  {
    files: ["registry/{components,variations,examples}/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...registryChecks,
        {
          selector: 'JSXAttribute[name.name="aria-pressed"]',
          message: "Use UI SDK Toggle or ToggleGroup to own the pressed state.",
        },
        {
          selector: 'JSXOpeningElement[name.name=/^[a-z]/] > JSXAttribute[name.name=/^on(Click|DoubleClick|Change|Input)$/]',
          message: "Use a UI SDK control for interactive elements. Pass native markup through its render prop.",
        },
        {
          selector: `JSXAttribute[name.name=/${INPUT_EVENTS}/][value.expression.type='Identifier']`,
          message: rawInput,
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
