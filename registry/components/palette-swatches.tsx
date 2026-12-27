export const palettes = [
  { value: "slate", label: "Slate", colors: ["#263249", "#64748b", "#d8e1ed"] },
  { value: "sand", label: "Sand", colors: ["#80654d", "#c39a72", "#f2dcc8"] },
  { value: "ember", label: "Ember", colors: ["#973c31", "#d77c48", "#f4c99a"] },
  { value: "rose", label: "Rose", colors: ["#873450", "#c26587", "#efd0d8"] },
  { value: "dusk", label: "Dusk", colors: ["#505873", "#8885a8", "#dec7d9"] },
  {
    value: "orchard",
    label: "Orchard",
    colors: ["#4c6745", "#88a567", "#dedca6"],
  },
  {
    value: "lagoon",
    label: "Lagoon",
    colors: ["#225e70", "#52a9a8", "#c0e3df"],
  },
  {
    value: "cobalt",
    label: "Cobalt",
    colors: ["#283f83", "#678be2", "#d2e1ff"],
  },
  { value: "iris", label: "Iris", colors: ["#594378", "#a385bf", "#e6d5f0"] },
  { value: "fjord", label: "Fjord", colors: ["#275a68", "#7eacc5", "#ddedf2"] },
  {
    value: "citrus",
    label: "Citrus",
    colors: ["#806132", "#d7a840", "#f9e7b1"],
  },
  { value: "mono", label: "Mono", colors: ["#27272a", "#71717a", "#e4e4e7"] },
]

export function PaletteSwatches({ colors }: { colors: readonly string[] }) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 -space-x-1">
      {colors.map((color) => (
        <span
          key={color}
          style={{ backgroundColor: color }}
          className="size-4 rounded-full ring-1 ring-background"
        />
      ))}
    </span>
  )
}
