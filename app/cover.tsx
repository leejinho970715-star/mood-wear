import Link from "next/link";
import { MoodFriend, greetings } from "./mood-friend";
import { useEffect, useState, useRef } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";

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
    45,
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
import { useReducedMotion } from "./motion-preference";

export function Cover({ select }: { select: (i: number) => void }) {
  const [index, set] = useState(0),
    [hover, hold] = useState(false),
    [pause, stop] = useState(false),
    reduce = useReducedMotion(),
    start = useRef(0);
  const [, tag, title, url, mood] = slides[index];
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
          <h1 className="sr-only">MOODWEAR — Wear Your Mood</h1>
          <div
            className="spread"
            role="group"
            aria-label="화보 선택"
            onMouseLeave={() => hold(false)}
            onBlur={() => hold(false)}
          >
            {slides.map(([label, , , href], i) => (
              <Link
                href={href}
                key={label}
                aria-label={label}
                aria-current={index === i ? "true" : undefined}
                style={
                  {
                    "--ink": accent(i),
                    "--delay": i * 65 + "ms",
                  } as React.CSSProperties
                }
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
                onClick={(e) => {
                  if (
                    window.matchMedia("(hover:none)").matches &&
                    index !== i
                  ) {
                    e.preventDefault();
                    set(i);
                  }
                  choose(i);
                }}
              >
                <small>0{i + 1}</small>
                <span>
                  {label.slice(0, label.lastIndexOf(" "))} <wbr />
                  <em>{label.split(" ").at(-1)}</em>
                </span>
              </Link>
            ))}
          </div>
          <div className="filmbar">
            <Link
              className="filmLink"
              href={url}
              onClick={() => choose(index)}
              onMouseEnter={() => hold(true)}
              onMouseLeave={() => hold(false)}
              onFocus={() => hold(true)}
              onBlur={() => hold(false)}
            >
              <b>{tag}</b>
              <span key={title}>{title}</span>
              <ArrowRight />
            </Link>
            <Link
              className="coverFriend"
              href="/mood-check"
              aria-label={greetings[mood] + " 무드 체크 시작"}
            >
              <span key={mood}>{greetings[mood]}</span>
              <MoodFriend mood={mood} />
            </Link>
            <div className="frames">
              {slides.map(([label], i) => (
                <button
                  key={label}
                  aria-label={label + " 화보 보기"}
                  aria-pressed={index === i}
                  style={{ "--ink": accent(i) } as React.CSSProperties}
                  onClick={() => {
                    set(i);
                    choose(i);
                  }}
                />
              ))}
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
        </div>
      </div>
    </>
  );
}
