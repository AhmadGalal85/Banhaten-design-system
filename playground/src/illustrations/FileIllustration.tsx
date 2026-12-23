import { useId } from "react"
import "./files.css"

type Paint = { ink: string; hatch: string; dots: string; accent: string }
const range = (length: number) => Array.from({ length }, (_, i) => i)

function Folder({ ink, hatch, dots }: Paint) {
  return (
    <>
      <path d="M24 130H216M48 34V142M192 55V142" opacity=".5" strokeDasharray="1 4" />
      <g className="file-sheet">
        <path d="M95 76V21H143L160 38V76M143 21V38H160" strokeDasharray="3 4" />
        <path d="M107 48H144M107 56H129" opacity=".55" strokeDasharray="1 4" />
      </g>
      <path d="M48 124V49Q48 44 53 44H80L92 56H95M160 56H172Q178 56 178 62V76" />
      <path d="M48 124V49Q48 44 53 44H80L92 56H95V76H68Q62 76 61 82Z" fill={hatch} stroke="none" />
      <path d="M48 119L61 81Q62 76 68 76H197Q203 76 201 82L187 124Q185 130 178 130H55Q45 130 48 119Z"
        fill={dots} />
      <path d="M67 89H92" strokeWidth="2.6" />
      <path d="M172 33h20m-10 -10v20" strokeWidth="1.8" />
      <circle cx="48" cy="130" r="2.1" fill={ink} />
      <path d="M33 66h5M35.5 63.5v5" />
    </>
  )
}

function Upload({ hatch, ink }: Paint) {
  return (
    <>
      <path d="M26 136H214M40 105H200" strokeDasharray="1 4" opacity=".45" />
      <path d="M44 109L67 81H89M151 81H173L196 109" />
      <path d="M44 109H92L101 120H139L148 109H196V132Q196 136 192 136H48Q44 136 44 132Z" fill={hatch} />
      <path d="M58 101H87M153 101H182" opacity=".55" strokeDasharray="1 4" />
      {[54, 73, 167, 186].map((x, n) => (
        <g key={x} className="file-stream" style={{ animationDelay: `${-.65 * n}s` }}>
          <path d={`M${x} 77v-42`} strokeDasharray="1 6" opacity=".64" />
          <circle cx={x} cy="32" r="2.3" fill={ink} stroke="none" />
        </g>
      ))}
      <g className="file-arrow">
        <path d="M109 99V57L95 71L81 57L120 18L159 57L145 71L131 57V99Z" strokeWidth="2" />
        <path d="M120 18L159 57L145 71L131 57V99H120Z" fill={hatch} stroke="none" />
        <path d="M120 27V91" opacity=".56" />
      </g>
    </>
  )
}

function Failure({ hatch, accent, ink }: Paint) {
  return (
    <>
      <path d="M28 88H86M158 88H214M71 15H169M71 143H145" strokeDasharray="1 4" opacity=".46" />
      <g className="file-tear">
        <path d="M75 76V22H144L169 47V72L145 63L124 78L102 66Z" />
        <path d="M144 22V47H169Z" fill={hatch} />
        <path d="M89 41H125M89 51H111" />
      </g>
      <path d="M132 136H68V94L96 84L118 96L140 81L150 86" />
      <path d="M68 94L96 84L118 96L140 81L150 86Q126 94 127 115H68Z" fill={hatch} stroke="none" />
      <path d="M80 126H102" />
      <g stroke={accent}>
        <circle cx="159" cy="117" r="25" strokeWidth="2" />
        <path d="M159 104V119" strokeWidth="3.8" />
        <circle cx="159" cy="128" r="2" fill={accent} />
        <path d="M48 69L58 77M49 99L55 96M183 79L193 72" strokeWidth="2" />
      </g>
      <circle cx="106" cy="80" r="1.8" fill={ink} />
      <path d="M135 77l-4 5M181 60l3 4" />
    </>
  )
}

function Search({ ink, hatch }: Paint) {
  return (
    <>
      {range(45).map(i => {
        const x = 24 + i % 9 * 24
        const y = 32 + Math.floor(i / 9) * 24
        const d = Math.hypot(x - 108, y - 70)
        if (d < 63 || (x >= 144 && y >= 100 && x < 216)) return null
        return <circle key={i} cx={x} cy={y} r="7" strokeWidth="1.15"
          opacity={d < 84 ? .58 : .35} strokeDasharray={d < 84 ? undefined : "1 3"} />
      })}
      <g className="file-glass">
        <circle cx="108" cy="70" r="46" strokeWidth="2" />
        <circle cx="108" cy="70" r="40" strokeWidth="1" />
        <path d="M137 106L146 115M144 99L153 108M144 115L154 105L185 136Q192 143 182 149Q178 151 174 145Z" fill={hatch} />
        <circle cx="108" cy="70" r="15" strokeDasharray="2 4" />
        <path d="M83 70H90M126 70H133M108 45V52M108 88V95" />
        <circle cx="108" cy="70" r="1.4" fill={ink} />
      </g>
    </>
  )
}

function Offline({ ink, hatch }: Paint) {
  return (
    <>
      <path d="M15 80H225" strokeDasharray="1 5" opacity=".5" />
      {[false, true].map(reverse => (
        <g key={String(reverse)} transform={reverse ? "translate(240 160) rotate(180)" : undefined}>
          <g className="file-plug">
            {[-2, -1, 0, 1, 2].map(i => (
              <path key={i} d={`M22 ${80 + i * 25}H38Q50 ${80 + i * 25} 50 ${80 + i * 19}V${80 + i * 6}Q50 80 61 80H69`}
                strokeWidth="1.25" strokeDasharray={i === 1 ? "2 4" : undefined} />
            ))}
            <circle cx="22" cy="30" r="2.1" fill={ink} />
            <path d="M94 56V104H87A24 24 0 0 1 87 56Z" fill={hatch} />
            <path d={reverse ? "M87 56V104M94 60H101V100H94M101 69V75M101 85V91"
              : "M87 56V104M94 68H108V74H94M94 86H108V92H94"} />
          </g>
        </g>
      ))}
      <path d="M120 33V49M101 39L109 51M139 39L131 51M120 111V127M101 121L109 109M139 121L131 109" />
    </>
  )
}

function Complete({ hatch, dots, ink }: Paint) {
  return (
    <>
      <path d="M36 140H204M120 9V22M120 133V151" strokeDasharray="1 4" opacity=".48" />
      <g className="file-rays">{range(32).map(i => (
        <path key={i} transform={`rotate(${i * 11.25} 120 80)`}
          d={i % 4 ? "M120 16V21" : "M120 9V21"} opacity={i % 4 ? .45 : 1} />
      ))}</g>
      <path d="M120 25L136 41H159V64L175 80L159 96V119H136L120 135L104 119H81V96L65 80L81 64V41H104Z
        M84 80a36 36 0 1 0 72 0a36 36 0 1 0 -72 0Z" fill={hatch} fillRule="evenodd" />
      <circle cx="120" cy="80" r="36" fill={dots} />
      <path d="M100 80L114 94L141 65" strokeWidth="5" stroke={ink} />
    </>
  )
}

const drawings = { empty: Folder, upload: Upload, error: Failure, search: Search, offline: Offline, success: Complete }
export type FileArt = keyof typeof drawings

export function FileIllustration({ kind, green = false, dark = false, motion = false }: {
  kind: FileArt
  green?: boolean
  dark?: boolean
  motion?: boolean
}) {
  const id = useId().replace(/:/g, "")
  const ink = green ? (dark ? "#74e8bc" : "#006d54") : (dark ? "#f1f2f4" : "#1c2024")
  const accent = green ? (dark ? "#ffa487" : "#bd422a") : ink
  const Drawing = drawings[kind]
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160" width="240" height="160"
      className={motion ? "bh-file-motion" : undefined} data-file-art={kind} aria-hidden="true" fill="none">
      <defs>
        <pattern id={id + "hatch"} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <path d="M2 0V5" stroke={ink} strokeWidth="1.2" />
        </pattern>
        <pattern id={id + "dots"} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r=".85" fill={ink} opacity=".58" />
        </pattern>
      </defs>
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <Drawing ink={ink} accent={accent} hatch={`url(#${id}hatch)`} dots={`url(#${id}dots)`} />
      </g>
    </svg>
  )
}
