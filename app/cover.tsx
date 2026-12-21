import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useReducedMotion, motion } from "framer-motion";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const tones = ["#ff746b", "#ffce39", "#80baff", "#65dfa3"];
const accent = (i: number) => tones[(i+3)%4];
const slides = [
  ["Wear Your Mood", "Mood Check", "오늘의 감정을 입다", "/mood-check", 0],
  ["Bold Streetwear", "Red", "강렬한 레드 윈드브레이커", "/collection/0", 0],
  ["Sunny Knitwear", "Yellow", "햇살을 닮은 니트웨어", "/collection/1", 1],
  ["Soft Denim", "Blue", "여유롭게 흐르는 데님", "/collection/2", 2],
  ["Natural Linen", "Green", "자연스러운 린넨의 결", "/collection/3", 3],
  ["Mood Lookbook", "Lookbook", "색으로 만나는 네 가지 룩", "/lookbook", 0],
  ["Daily Essentials", "Shop", "매일 입고 싶은 아이템", "/shop", 1],
  ["Mood Journal", "Journal", "감정과 스타일 이야기", "/journal", 2],
] as const;
export function Cover({ select }: { select: (i: number) => void }) {
  const [index, set] = useState(0),
    [hover, hold] = useState(false),
    [pause, stop] = useState(false),
    reduce = useReducedMotion(),
    start = useRef(0);
  const [, tag, title, url, img] = slides[index];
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
        {["main", "cover1", "cover2", "cover3"].map((name, i) => (
          <div
            className={img === i ? "scene showing" : "scene"}
            onTransitionEnd={(e) => {
              if (img !== i && e.propertyName === "opacity") {
                for (const a of e.currentTarget.firstElementChild?.getAnimations() ??
                  [])
                  a.currentTime = 0;
              }
            }}
            key={name}
            style={{
              opacity: img === i ? 1 : 0,
            }}
          >
            <div
              style={{
                backgroundImage: "url(" + base + "/" + name + ".webp)",
                animationPlayState: pause ? "paused" : undefined,
              }}
            />
          </div>
        ))}
        <div className="frame">
          <h1 onMouseLeave={() => hold(false)} onBlur={() => hold(false)}>
            {slides.map(([label, , , href], i) => (
              <span key={label}>
                <Link
                  className={index === i ? "lit" : ""}
                  onClick={() => choose(i)}
                  onMouseEnter={() => {
                    hold(true);
                    set(i);
                  }}
                  onFocus={() => {
                    hold(true);
                    set(i);
                  }}
                  href={href}
                >
                  {label}
                </Link>
                {i < slides.length - 1 && <b>, </b>}
              </span>
            ))}
          </h1>
          <div className="rail">
            <Link
              className="caption"
              onClick={() => choose(index)}
              href={url}
              onMouseEnter={() => hold(true)}
              onMouseLeave={() => hold(false)}
            >
              <small>0{index + 1} / 08</small>
              <strong>{tag}</strong>
              <b key={index}>{title}</b>
              <ArrowRight />
            </Link>
            <div className="steps">
              {slides.map(([label], i) => (
                <button
                  key={label}
                  aria-pressed={index === i}
                  aria-label={label}
                  style={{ "--dot": accent(i) } as React.CSSProperties}
                  onClick={() => {
                    set(i);
                    choose(i);
                  }}
                />
              ))}
              {!reduce && (
                <button
                  aria-label={pause ? "재생" : "일시 정지"}
                  onClick={() => stop(!pause)}
                >
                  {pause ? <Play /> : <Pause />}
                </button>
              )}
            </div>
          </div>
          <Link href="/mood-check" className="buddy">
            <b>오늘 기분은 어때요?</b>
            <img src={base + "/momo.svg"} alt="무드 체크 하기" />
          </Link>
        </div>
      </div>
      <Link className="mobileCheck" href="/mood-check">
        오늘의 무드 체크하기 <ArrowRight />
      </Link>
    </>
  );
}
export function Intro() {
  const [count, show] = useState(false);
  return (
    <div className="intro">
      <div className="statement">
        <img src={base + "/logo.svg"} alt="MOODWEAR" />
        <p>
          오늘의 감정을 <em>색상</em>과 <em>소재</em>, <em>실루엣</em>으로
          표현합니다. 지금 느끼는 감정부터 원하는 분위기까지,{" "}
          <em>나만의 스타일</em>을 찾아보세요.
        </p>
        <div>
          <Link className="pill" href="/shop">
            Shop <ArrowRight />
          </Link>{" "}
          <Link href="/mood-check" className="pill">
            Mood Check
          </Link>
        </div>
      </div>
      <h2>
        In <i>numbers</i>
      </h2>
      <motion.div
        className="numbers"
        onViewportEnter={() => show(true)}
        viewport={{ once: true }}
      >
        {["무드 컬러", "감정 키워드", "스타일 아이템"].map((v, i) => (
          <div key={v}>
            {v}
            <b>{count && <Counter n={[4, 12, 32][i]} />}</b>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
function Counter({ n }: { n: number }) {
  const [v, set] = useState(0),
    reduce = useReducedMotion();
  useEffect(() => {
    const start = performance.now();
    let id = 0;
    function step() {
      const t = Math.min(1, (performance.now() - start) / 950);
      set(Math.round(n * (1 - (1 - t) ** 3)));
      if (t < 1) id = requestAnimationFrame(step);
    }
    if (!reduce) step();
    return () => cancelAnimationFrame(id);
  }, [n, reduce]);
  return <>{reduce ? n : v}</>;
}
