import Image from "next/image"

import styles from "./agent-bridge.module.css"

function Cursor({ name, icon }: { name: string; icon: string }) {
  return (
    <span className={styles.cursor}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path
          d="M1 1 7 23 11 12 23 7Z"
          stroke="var(--background)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <span className={styles.tag}>
        <Image
          src={`/agents/${icon}`}
          width={18}
          height={18}
          unoptimized
          alt=""
        />
        {name}
      </span>
    </span>
  )
}

export function AgentBridge() {
  return (
    <span aria-hidden="true" className={styles.canvas}>
      <span className={styles.source}>
        <svg
          className={styles.trail}
          viewBox="0 0 460 260"
          fill="none"
          stroke="currentColor"
        >
          <path
            strokeDasharray="2 7"
            strokeLinecap="round"
            strokeWidth="1.4"
            d="M0 220C132 220 185 215 260 114S377 5 446 24"
          />
          <path
            opacity=".42"
            d="M98 18h8m-4-4v8M237 252h8m-4-4v8M356 219h8m-4-4v8"
          />
        </svg>
        <Cursor name="Claude" icon="claude.svg" />
      </span>
      <span className={styles.result}>
        <svg
          className={styles.trail}
          viewBox="0 0 460 260"
          fill="none"
          stroke="currentColor"
        >
          <path
            strokeDasharray="2 7"
            strokeLinecap="round"
            strokeWidth="1.4"
            d="M14 149C100 185 119 257 237 246S380 109 460 111"
          />
          <path
            opacity=".42"
            d="M252 15h8m-4-4v8M350 182h8m-4-4v8M81 14h8m-4-4v8"
          />
        </svg>
        <Cursor name="Codex" icon="codex.png" />
      </span>
    </span>
  )
}
