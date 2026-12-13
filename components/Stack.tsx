"use client";
import { useId } from "react";
import { motion, type MotionValue } from "motion/react";

// The three faces share one isometric projection and a continuous beveled rim.
const face =
  "M 264 -112 Q 300 -130 336 -112 L 520 -20 Q 560 0 520 20 L 336 112 Q 300 130 264 112 L 80 20 Q 40 0 80 -20 Z";
const side =
  "M60 0 Q60 10 80 20 L264 112 Q300 130 336 112 L520 20 Q540 10 540 0 V32 Q540 42 520 52 L336 144 Q300 162 264 144 L80 52 Q60 42 60 32 Z";
const seam = "M60 0 Q60 10 80 20 L264 112 Q300 130 336 112 L520 20 Q540 10 540 0";
const bars = Array.from({ length: 30 }, (_, i) => i);
export default function Stack({ offset }: { offset: MotionValue<number> }) {
  const id = "stack" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const fill = (key: string) => "url(#" + id + key + ")";
  return (
    <motion.div
      className="stack ly-collage"
      style={{ y: offset }}
      data-m-loop=""
      data-visual=""
      aria-label="An interactive illustration of three software layers"
    >
      <svg className="stack-art" viewBox="0 0 600 650" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id={id + "face"} x1="0" x2=".78" y2="1">
            <stop stopColor="#93978e" />
            <stop offset=".21" stopColor="#565956" />
            <stop offset=".5" stopColor="#2d302f" />
            <stop offset=".8" stopColor="#202322" />
            <stop offset="1" stopColor="#101211" />
          </linearGradient>
          <linearGradient id={id + "metal"}>
            {[
              "#535653",
              "#272925",
              "#191a18",
              "#181a18",
              "#353732",
              "#60615c",
              "#202120",
              "#090a09",
              "#0b0d0c",
              "#181a16",
              "#3c403d",
            ].map((c, i) => (
              <stop
                key={i}
                stopColor={c}
                offset={
                  ["0", ".04", ".18", ".39", ".47", ".494", ".53", ".6", ".84", ".97", "1"][i]
                }
              />
            ))}
          </linearGradient>
          <linearGradient id={id + "rim"} x2="1" y2=".25">
            <stop stopColor="#ffffff" />
            <stop offset=".38" stopColor="#676b63" />
            <stop offset=".51" stopColor="#eeefe8" />
            <stop offset=".77" stopColor="#676a62" />
            <stop offset="1" stopColor="#b9bfb0" />
          </linearGradient>
          <linearGradient id={id + "core"}>
            <stop stopColor="currentColor" />
            <stop offset=".12" stopColor="#fbfff0" />
            <stop offset=".39" stopColor="currentColor" />
            <stop offset=".51" stopColor="#fff" />
            <stop offset=".61" stopColor="currentColor" />
            <stop offset=".89" stopColor="currentColor" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <radialGradient id={id + "shine"}>
            <stop stopColor="#fff" />
            <stop offset=".46" stopColor="currentColor" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id + "light"} x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset=".72" stopColor="currentColor" stopOpacity=".06" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".85" />
          </linearGradient>
          <pattern
            id={id + "holes"}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="matrix(1 .5 -1 .5 0 0)"
          >
            <circle cx="4" cy="4.7" r="1.5" fill="#fff" opacity=".16" />
            <circle cx="4" cy="4" r="1.45" fill="#050706" />
          </pattern>
          <pattern id={id + "lines"} width="6" height="15" patternUnits="userSpaceOnUse">
            <path stroke="black" opacity=".28" d="M0 0v15" />
          </pattern>
          <pattern
            id={id + "circuit"}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
            patternTransform="matrix(1 .5 -1 .5 0 0)"
          >
            <path stroke="currentColor" d="M48 0H0V48" strokeWidth="1.2" />
            <circle r="3" fill="currentColor" />
          </pattern>
          <filter id={id + "blur"} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="17" />
          </filter>
          <g id={id + "plate"}>
            <path d={side} fill={fill("metal")} stroke="#070807" strokeWidth="2" />
            <path d={seam} transform="translate(0,29)" stroke={fill("rim")} strokeOpacity=".6" />
            <path d={seam} transform="translate(0,4)" stroke="#090b09" strokeWidth="1.7" />
            <path d={face} fill={fill("face")} stroke={fill("rim")} strokeWidth="1.6" />
            <path
              d={face}
              transform="translate(12 0) scale(.96)"
              stroke="#000"
              strokeOpacity=".65"
            />
            <path
              d={face}
              transform="translate(13 1) scale(.956)"
              stroke="#fff"
              strokeOpacity=".19"
            />
          </g>
        </defs>
        <g stroke="currentColor" strokeOpacity=".25" strokeWidth="1">
          <path d="M60 158V482M540 158V482M300 52V598" strokeDasharray="2 6" />
          {[158, 307, 456].map((y) => (
            <g key={y} transform={"translate(0 " + y + ")"}>
              <path d="M0 0 300 -150 600 0 300 150Z" strokeDasharray="3 7" />
              <path d="M5 -6v12m-6 -6h12M595 -6v12m-6 -6h12" strokeOpacity=".65" />
            </g>
          ))}
        </g>
        <g transform="translate(0 459)">
          <path d={face} fill="#000" transform="translate(0 39)" filter={fill("blur")} />
          <g className="base-plane">
            <use href={"#" + id + "plate"} />
            <path d={face} fill={fill("holes")} opacity=".8" />
            <path
              d={face}
              fill={fill("circuit")}
              opacity=".48"
              transform="translate(30 0) scale(.9)"
            />
            <path
              d={face}
              fill={fill("shine")}
              opacity=".44"
              transform="translate(0 -24)"
              filter={fill("blur")}
            />
            {bars.map((i) => (
              <path
                key={i}
                d="M0 0v13"
                strokeWidth="3"
                stroke="#040504"
                transform={"translate(" + (350 + i * 5) + " " + (114 - i * 2.5) + ")"}
              />
            ))}
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={99 + i * 10} cy={45 + i * 5} r="2.6" fill="currentColor" />
            ))}
          </g>
        </g>
        <g transform="translate(0 308)">
          <path
            d={face}
            fill="currentColor"
            opacity=".4"
            filter={fill("blur")}
            transform="translate(0 15)"
          />
          <path d={side} fill={fill("core")} stroke="currentColor" strokeWidth="1.8" />
          <path d={side} fill={fill("lines")} />
          <path
            d={seam}
            transform="translate(0 27)"
            stroke="white"
            strokeOpacity=".75"
            strokeWidth="1.5"
          />
          <path d={face} fill="currentColor" stroke="white" strokeWidth="1.8" />
          <path
            d={face}
            transform="translate(30 -12) scale(.9)"
            fill="#202709"
            filter={fill("blur")}
            opacity=".68"
          />
          <path d={face} fill={fill("holes")} opacity=".38" />
          <path
            d={face}
            transform="translate(17 0) scale(.944)"
            stroke="white"
            strokeWidth="1.3"
            opacity=".75"
          />
        </g>
        <g transform="translate(0 156)">
          <g className="code-plane">
            <use href={"#" + id + "plate"} />
            <path d={side} fill={fill("light")} />
            <path d={seam} transform="translate(0,32)" stroke="currentColor" strokeWidth="1.4" />
            <path
              d={face}
              fill={fill("holes")}
              transform="translate(19 0) scale(.936)"
              opacity=".67"
            />
            <g
              transform="matrix(1 .5 -1 .5 300 0)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="12"
            >
              <path
                id={id + "code"}
                d="M-43 -35 -80 0 -43 35 M20 -60 -20 60 M43 -35 80 0 43 35"
                stroke="#10120e"
                strokeWidth="18"
              />
              <path
                d="M-43 -35 -80 0 -43 35 M20 -60 -20 60 M43 -35 80 0 43 35"
                stroke="currentColor"
                transform="translate(-2 -2)"
              />
              {[-96, 96].flatMap((x) =>
                [-96, 96].map((y) => (
                  <g key={x + "," + y} transform={"translate(" + x + " " + y + ")"} strokeWidth="1">
                    <circle r="5" fill="#111" stroke="#8b8d84" />
                    <path d="M-2.5 0H2.5" stroke="#999" />
                  </g>
                )),
              )}
            </g>
            <path d="M100 44l40 20" stroke="#0b0d0b" strokeLinecap="round" strokeWidth="8" />
            <path d="M100 44l28 14" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
            {bars.slice(0, 12).map((i) => (
              <path
                key={i}
                d="M0 0v10"
                strokeWidth="2"
                stroke="#767770"
                transform={"translate(" + (430 + i * 5) + " " + (75 - i * 2.5) + ")"}
              />
            ))}
          </g>
        </g>
      </svg>
    </motion.div>
  );
}
