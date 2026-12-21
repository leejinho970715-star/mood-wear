import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Play,
  Pause,
  Printer,
} from "lucide-react";
import { Title } from "./title";
import { chapters, principles, studies } from "./brand-data";
import { colors, names, moods, words } from "./data";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const image = (name: string) => base + "/editorial/" + name + ".webp";
const number = (i: number) => String(i + 1).padStart(2, "0");
function Process() {
  const box = useRef<HTMLDivElement>(null),
    start = useRef([0, 0]),
    visible = useInView(box, { amount: 0.24 }),
    reduce = useReducedMotion();
  const [i, set] = useState(0),
    [auto, play] = useState<boolean | null>(null);
  const running = auto ?? !reduce;
  useEffect(() => {
    if (!running || !visible) return;
    const id = setInterval(
      () => set((prev) => (prev + 1) % studies.length),
      5000,
    );
    return () => clearInterval(id);
  }, [running, visible]);
  const [photo, en, title, desc] = studies[i];
  function step(dir: number) {
    play(false);
    set((i + dir + studies.length) % studies.length);
  }
  return (
    <div id="process" className="brandBlock">
      <Title>
        In the <i>Studio</i>
      </Title>
      <div
        className="atelier"
        role="region"
        aria-label="제작 과정과 소재 스터디"
        ref={box}
        tabIndex={0}
        onKeyDown={(e) => {
          if (
            ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)
          ) {
            e.preventDefault();
            step(["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 1);
          }
        }}
      >
        <div
          className="studyImage"
          onTouchStart={(e) =>
            (start.current = [e.touches[0].clientX, e.touches[0].clientY])
          }
          onTouchEnd={(e) => {
            const dx = start.current[0] - e.changedTouches[0].clientX,
              dy = start.current[1] - e.changedTouches[0].clientY;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
              step(Math.sign(dx));
          }}
        >
          <img key={i} src={image(photo)} alt={title} />
          <span>{number(i)} / 08</span>
        </div>
        <div className="studyCaption">
          <div key={i} aria-live={running ? "off" : "polite"}>
            <small>{en}</small>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
          <div className="studyButtons">
            <button aria-label="이전 장면" onClick={() => step(-1)}>
              <ArrowUp />
            </button>
            <button aria-label="다음 장면" onClick={() => step(1)}>
              <ArrowDown />
            </button>
            <button onClick={() => play(!running)}>
              {running ? <Pause /> : <Play />}
              {running ? "일시 정지" : "자동 재생"}
            </button>
          </div>
        </div>
      </div>
      <p className="note">
        제작 과정을 설명하기 위해 AI로 구성한 이미지입니다. 사진을 좌우로
        넘기거나 방향키로 장면을 선택하세요.
      </p>
    </div>
  );
}
export function AboutUs() {
  return (
    <div className="brandStory">
      <div className="brandLead">
        <div>
          <small>MOODWEAR®　/　ABOUT US</small>
          <Title primary>
            Wear your
            <br />
            <i>own color.</i>
          </Title>
          <h3>오늘의 감정을 입다.</h3>
          <p>
            아침에 옷장을 열면 늘 입던 셔츠도 다르게 보이는 날이 있습니다.
            어제는 소매를 걷고 싶었고, 오늘은 그 위에 넉넉한 니트를 겹치고
            싶습니다.
          </p>
          <p>
            무드웨어는 그 작은 차이에서 시작합니다. 지금 느끼는 감정과 오늘
            원하는 분위기를 색과 소재, 옷의 형태로 풀어냅니다.
          </p>
          <a href="#process" className="pill">
            제작 과정 보기 <ArrowDown />
          </a>
        </div>
        <figure>
          <img
            src={image("study0")}
            alt="패션 스케치 위에서 나란히 비교하는 네 가지 원단"
          />
          <figcaption>01 — 04　/　The mood palette</figcaption>
        </figure>
      </div>
      <div className="brandBlock">
        <Title>
          Design <i>notes</i>
        </Title>
        <div className="principles">
          {principles.map(([word, title, body], i) => (
            <div key={word}>
              <small>
                {number(i)}　/　{word}
              </small>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
      <Process />
      <div className="brandExtras">
        <Link href="/pitch">
          Pitch Deck <ArrowRight />
        </Link>
        <Link href="/portfolio">
          Portfolio <ArrowRight />
        </Link>
      </div>
      <div className="crosslinks">
        <Link href="/mood-check">
          나의 무드 찾기 <ArrowRight />
        </Link>
        <Link href="/white-paper">
          브랜드 백서 읽기 <ArrowRight />
        </Link>
      </div>
    </div>
  );
}
export function WhitePaper() {
  const [active, set] = useState(0);
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".chapter"));
    function sync() {
      let current = 0;
      nodes.forEach((el, i) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.38) current = i;
      });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3)
        current = nodes.length - 1;
      set(current);
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);
  return (
    <div className="brandStory paper" id="paper">
      <div className="paperHead">
        <small>MOODWEAR®　/　BRAND DOCUMENT　01</small>
        <Title primary>
          White <i>Paper</i>
        </Title>
        <div className="stripes">
          {colors.map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </div>
        <div className="abstract">
          <div>
            <h3>감정에서 옷장까지</h3>
            <p>
              무드웨어의 디자인 원칙부터 스타일 추천 방식, 앞으로 만들 상품과
              서비스까지. 브랜드가 지금 제공하는 경험과 다음 단계의 제안을
              구분해 담았습니다.
            </p>
          </div>
          <button className="pill" onClick={() => window.print()}>
            <Printer />
            인쇄 · PDF 저장
          </button>
        </div>
      </div>
      <div className="paperGrid">
        <div
          id="contents"
          className="toc"
          role="navigation"
          aria-label="백서 목차"
        >
          <strong>
            Contents <i>목차</i>
          </strong>
          {chapters.map(([title], i) => (
            <a
              key={title}
              href={"#chapter-" + number(i)}
              aria-current={i === active ? "location" : undefined}
            >
              <b>{number(i)}</b>
              {title}
            </a>
          ))}
        </div>
        <div>
          {chapters.map(([title, ...body], i) => (
            <div
              key={title}
              className="chapter"
              id={"chapter-" + number(i)}
              tabIndex={-1}
            >
              <small style={{ borderColor: colors[i % 4] }}>
                CHAPTER {number(i)}
              </small>
              <Title>{title}</Title>
              {body.map((copy) => (
                <p key={copy}>{copy}</p>
              ))}
              {i === 2 && (
                <div className="paletteLinks">
                  {moods.map((m, j) => (
                    <Link
                      key={m}
                      style={{ background: colors[j] }}
                      href={"/collection/" + j}
                    >
                      <small>{names[j]} ↗</small>
                      <h3>{m}</h3>
                      {words[j]}
                    </Link>
                  ))}
                </div>
              )}
              {i === 4 && (
                <Link className="inlineLink" href="/mood-check">
                  무드미터에서 직접 확인하기 <ArrowRight />
                </Link>
              )}
              <a className="return" href="#contents">
                목차로 <ArrowUp />
              </a>
            </div>
          ))}
        </div>
      </div>
      <div className="crosslinks">
        <Link href="/about">
          About Us <ArrowRight />
        </Link>
        <Link href="/lookbook">
          룩북 둘러보기 <ArrowRight />
        </Link>
      </div>
    </div>
  );
}
