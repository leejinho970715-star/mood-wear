import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const tones = ["#ff746b", "#ffce39", "#80baff", "#65dfa3"];
const accent = (i: number) => tones[(i + 3) % 4];
const slides = [
  [
    "Wear Your Mood",
    "Mood Check",
    "오늘의 감정을 입다",
    "/mood-check",
    "mood",
    81,
  ],
  [
    "Bold Streetwear",
    "Red",
    "강렬한 레드 윈드브레이커",
    "/collection/0",
    "street",
    79,
  ],
  [
    "Sunny Knitwear",
    "Yellow",
    "햇살을 닮은 니트웨어",
    "/collection/1",
    "knit",
    82,
  ],
  ["Soft Denim", "Blue", "여유롭게 흐르는 데님", "/collection/2", "denim", 83],
  [
    "Natural Linen",
    "Green",
    "자연스러운 린넨의 결",
    "/collection/3",
    "linen",
    83,
  ],
  [
    "Mood Lookbook",
    "Lookbook",
    "색으로 만나는 네 가지 룩",
    "/lookbook",
    "look",
    83,
  ],
  ["Daily Essentials", "Shop", "매일 입고 싶은 아이템", "/shop", "daily", 79],
  [
    "Mood Journal",
    "Journal",
    "감정과 스타일 이야기",
    "/journal",
    "journal",
    82,
  ],
] as const;
export function Cover({ select }: { select: (i: number) => void }) {
  const [index, set] = useState(0),
    [hover, hold] = useState(false),
    [pause, stop] = useState(false),
    reduce = useReducedMotion(),
    start = useRef(0);
  const [heading, tag, title, url] = slides[index];
  useEffect(() => {
    if (hover || pause || reduce) return;
    const id = setTimeout(() => set((index + 1) % slides.length), 4600);
    return () => clearTimeout(id);
  }, [index, hover, pause, reduce]);
  function choose(i: number) {
    if (i >= 1 && i <= 4) select(i - 1);
  }
  return (
    <>
      <div
        className="stage"
        style={{ "--accent": accent(index) } as React.CSSProperties}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = start.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 55)
            set((index + Math.sign(dx) + slides.length) % slides.length);
        }}
      >
        {slides.map(([, , , , name, focus], i) => (
          <div
            className={index === i ? "scene showing" : "scene"}
            onTransitionEnd={(e) => {
              if (index !== i && e.propertyName === "opacity") {
                for (const a of e.currentTarget.firstElementChild?.getAnimations() ??
                  [])
                  a.currentTime = 0;
              }
            }}
            key={name}
            style={
              {
                opacity: index === i ? 1 : 0,
                "--focus": focus + "%",
              } as React.CSSProperties
            }
          >
            <div
              style={{
                backgroundImage:
                  "url(" + base + "/editorial/" + name + ".webp)",
                animationPlayState: pause ? "paused" : undefined,
              }}
            />
          </div>
        ))}
        <div className="folio">
          <div
            className="feature"
            onMouseEnter={() => hold(true)}
            onMouseLeave={() => hold(false)}
            onFocus={() => hold(true)}
            onBlur={() => hold(false)}
          >
            <div className="edition">
              <span>0{index + 1} / 08</span> {tag}
            </div>
            <Link href={url} onClick={() => choose(index)}>
              <h1 key={heading}>
                {heading.slice(0, heading.lastIndexOf(" "))}
                <br />
                <em>{heading.split(" ").at(-1)}</em>
              </h1>
              <div className="action">
                <span key={title}>{title}</span> <ArrowRight />
              </div>
            </Link>
          </div>
          <div
            className="swatches"
            role="group"
            aria-label="화보 선택"
            onMouseLeave={() => hold(false)}
            onBlur={() => hold(false)}
          >
            {slides.map(([label], i) => (
              <button
                key={label}
                aria-pressed={index === i}
                style={{ "--ink": accent(i) } as React.CSSProperties}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    hold(true);
                    set(i);
                  }
                }}
                onFocus={(e) => {
                  if (e.target.matches(":focus-visible")) {
                    hold(true);
                    set(i);
                  }
                }}
                onClick={() => {
                  set(i);
                  choose(i);
                }}
              >
                <span />
                {label}
              </button>
            ))}
          </div>
          {!reduce && (
            <button
              className="playback"
              aria-label={pause ? "재생" : "일시 정지"}
              onClick={() => stop(!pause)}
            >
              {pause ? <Play /> : <Pause />}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
