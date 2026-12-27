// Copies our own components into a starter app, so the app's
// `src/components/<name>.tsx` stays the same file as
// `registry/components/<name>.tsx`. Only files the starter already has are
// written: the starter picks which components it uses.
//
//   bun scripts/sync-to-starter.ts ../next-shadcn-uisdk
//
// `src/components/ui` is not touched: both sides install shadcn/ui's official
// UI SDK components there with `shadcn add`.
//
// kiranism-ui is the source of truth: edit here, then sync.
import {
  copyFileSync,
  existsSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs"
import path from "node:path"

const target = process.argv[2]
if (!target) {
  console.error("Usage: bun scripts/sync-to-starter.ts <starter-dir>")
  process.exit(1)
}

const root = process.cwd()
const componentsDir = path.resolve(target, "src/components")
const libDir = path.resolve(target, "src/lib")

// The registry ships lucide icons. A starter with `src/components/icons.tsx`
// imports icons only through its `Icons` map, so each lucide icon becomes the
// matching `Icons.<key>` (Tabler underneath).
const starterIcons: Record<string, string> = {
  ArrowDownIcon: "arrowDown",
  ArrowLeftIcon: "arrowLeft",
  ArrowRightIcon: "arrowRight",
  ArrowUpIcon: "arrowUp",
  CalendarIcon: "calendar",
  CheckIcon: "check",
  ChevronDownIcon: "chevronDown",
  ChevronLeftIcon: "chevronLeft",
  ChevronRightIcon: "chevronRight",
  ChevronsLeftIcon: "chevronsLeft",
  ChevronsRightIcon: "chevronsRight",
  ChevronsUpDownIcon: "chevronsUpDown",
  CircleAlertIcon: "alertCircle",
  CircleCheckIcon: "circleCheck",
  ClockIcon: "clock",
  CodeIcon: "code",
  ExternalLinkIcon: "externalLink",
  EyeOffIcon: "eyeOff",
  FileArchiveIcon: "fileZip",
  FileIcon: "page",
  FileSpreadsheetIcon: "fileTypeXls",
  FileTextIcon: "post",
  FileType2Icon: "fileTypeDoc",
  FileTypeIcon: "fileTypePdf",
  ImageIcon: "media",
  InfoIcon: "info",
  Loader2Icon: "spinner",
  LoaderIcon: "spinner",
  MinusIcon: "minus",
  MoreHorizontalIcon: "moreHorizontal",
  MusicIcon: "music",
  OctagonXIcon: "circleX",
  PanelLeftIcon: "panelLeft",
  PauseIcon: "pause",
  PipetteIcon: "pipette",
  PlayIcon: "play",
  SearchIcon: "search",
  TriangleAlertIcon: "warning",
  UploadIcon: "upload",
  VideoIcon: "video",
  XIcon: "close",
}

const iconsFile = path.resolve(target, "src/components/icons.tsx")
const iconKeys = existsSync(iconsFile)
  ? new Set(
      [
        ...readFileSync(iconsFile, "utf8").matchAll(/^\s+(\w+): Icon\w+,?$/gm),
      ].map((match) => match[1])
    )
  : null

const toStarterIcons = (code: string, file: string) => {
  const names: string[] = []
  let out = code.replace(
    /import \{([^}]*)\} from "lucide-react"\n/g,
    (_, list: string) => {
      names.push(
        ...list
          .split(",")
          .map((name) => name.trim())
          .filter(Boolean)
      )
      return 'import { Icons } from "@/components/icons"\n'
    }
  )
  for (const name of names) {
    const key = starterIcons[name]
    if (!key || !iconKeys?.has(key)) {
      throw new Error(`[sync] ${file}: no Icons.${key ?? "?"} for ${name}`)
    }
    out = out.replace(new RegExp(`\\b${name}\\b`, "g"), `Icons.${key}`)
  }
  return out
}

const rewrite = (code: string, file: string) => {
  const out = code
    .replaceAll("@/registry/components/", "@/components/")
    .replaceAll("@/registry/lib/", "@/lib/")
  return iconKeys ? toStarterIcons(out, file) : out
}

const written: string[] = []
const skipped: string[] = []
const dir = "registry/components"
for (const file of readdirSync(path.join(root, dir))) {
  if (!file.endsWith(".tsx")) continue
  const out = path.join(componentsDir, file)
  if (!existsSync(out)) {
    skipped.push(file)
    continue
  }
  const code = readFileSync(path.join(root, dir, file), "utf8")
  writeFileSync(out, rewrite(code, file))
  written.push(`src/components/${file}`)
}

copyFileSync(
  path.join(root, "registry/lib/kiranism-utils.ts"),
  path.join(libDir, "kiranism-utils.ts")
)
written.push("src/lib/kiranism-utils.ts")

console.log(`[sync] wrote ${written.length} files to ${path.resolve(target)}`)
console.log(written.join("\n"))
console.log(`[sync] not in the starter, skipped: ${skipped.join(", ")}`)
