import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as Slider } from "swiper";
import { useInView } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { names, moods, colors } from "./data";
import "swiper/css";

import { useReducedMotion } from "./motion-preference";

export function LookSlider({ order }: { order: number[] }) {
  const ref = useRef<HTMLDivElement>(null),
    visible = useInView(ref),
    reduce = useReducedMotion();
  const [api, ready] = useState<Slider>(),
    [active, set] = useState(0),
    [play, toggle] = useState<boolean | null>(null),
    [over, hover] = useState(false),
    [busy, touch] = useState(false);
  const running = play ?? !reduce;
  useEffect(() => {
    if (!api || api.destroyed || !running || !visible || over || busy) return;
    const timer = setTimeout(() => {
      if (!api.destroyed) api.slideNext();
    }, 4200);
    return () => clearTimeout(timer);
  }, [active, api, running, visible, over, busy]);
  return (
    <div
      ref={ref}
      className="reel"
      role="region"
      aria-label="무드 룩북"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") api?.slideNext();
        if (e.key === "ArrowLeft") api?.slidePrev();
      }}
    >
      <div className="controls">
        <strong>
          0{active + 1} / 0{order.length}
        </strong>
        <div>
          {order.map((id, i) => (
            <button
              key={id}
              aria-label={names[id] + " 룩"}
              style={{ "--tone": colors[id] } as React.CSSProperties}
              aria-pressed={i === active}
              onClick={() => api?.slideToLoop(i)}
            />
          ))}
        </div>
        <button aria-label="이전 룩" onClick={() => api?.slidePrev()}>
          <ChevronLeft />
        </button>
        <button
          aria-label={running ? "룩북 일시 정지" : "룩북 재생"}
          onClick={() => toggle(!running)}
        >
          {running ? <Pause /> : <Play />}
        </button>
        <button aria-label="다음 룩" onClick={() => api?.slideNext()}>
          <ChevronRight />
        </button>
      </div>
      <div
        onPointerEnter={e => {if(e.pointerType==="mouse") hover(true)}}
        onPointerLeave={() => hover(false)}
        onFocus={e => {if(e.target.matches(":focus-visible"))toggle(false)}}
      >
        <Swiper
          onSwiper={ready}
          loop
          grabCursor
          speed={reduce ? 0 : 720}
          spaceBetween={16}
          slidesPerView={1.14}
          breakpoints={{
            680: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          onTouchStart={() => touch(true)}
          onTouchEnd={() => touch(false)}
          onRealIndexChange={(s) => set(s.realIndex)}
        >
          {order.map((i) => (
            <SwiperSlide key={i}>
              <Link href={"/lookbook/" + i}>
                <img
                  draggable={false}
                  src={
                    (process.env.NEXT_PUBLIC_BASE_PATH || "") +
                    "/l" +
                    i +
                    ".webp"
                  }
                  alt={moods[i] + " 스타일링"}
                />
                <div
                  className="frost"
                  style={{ "--tone": colors[i] } as React.CSSProperties}
                >
                  <small style={{ color: i === 1 ? "black" : "white" }}>
                    0{i + 1} / {names[i]}
                  </small>
                  <h3>{moods[i]}</h3>
                  <ArrowRight />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
