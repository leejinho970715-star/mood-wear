import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { useInView } from "framer-motion";
import { Title } from "./title";
import { colors, moods, names } from "./data";
import { files } from "./stories";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const photo = (id: number, style: number) =>
  base + "/files/" + id + "-" + style + ".webp";
const num = (n: number) => String(n + 1).padStart(2, "0");
const deck = [
  [
    "Brand Presentation",
    "Wear Your",
    "Mood.",
    "오늘의 감정을 입다.",
    "네 가지 색, 열두 가지 감정. 옷장을 여는 순간부터 나만의 스타일을 발견하는 브랜드, MOODWEAR.",
    "mood",
    "",
    "",
  ],
  [
    "Our Question",
    "How do",
    "you feel?",
    "어제 좋아했던 옷이 오늘은 낯설다면?",
    "분명 잘 맞는 옷인데 오늘따라 손이 가지 않는 날이 있습니다. 날씨와 일정만큼 자주 달라지는 것, 바로 오늘의 기분입니다.",
    "journal",
    "",
    "",
  ],
  [
    "Point of View",
    "Two ways",
    "to dress.",
    "지금의 나와 오늘 만나고 싶은 나.",
    "긴장한 날엔 빨간 셸로 그 에너지를 드러낼 수도, 부드러운 초록 셔츠를 입고 여유로운 분위기를 선택할 수도 있습니다.",
    "street",
    "/mood-check",
    "두 가지 모드 체험하기",
  ],
  [
    "Experience",
    "Find your",
    "palette.",
    "점 하나에서 시작하는 코디.",
    "무드미터에서 유쾌도와 에너지를 선택하세요. 원하는 스타일, 입을 상황, 계절과 예산을 더하고 마음에 드는 코디를 저장합니다.",
    "study0",
    "/mood-check",
    "무드 체크",
  ],
  [
    "Style Universe",
    "Four",
    "colors.",
    "색으로 읽는 네 가지 스타일.",
    "레드의 선명한 윤곽, 옐로의 빛나는 짜임, 블루의 느슨한 겹, 그린의 바람이 통하는 여백.",
    "palette",
    "/collection",
    "컬렉션 둘러보기",
  ],
  [
    "Mood Portfolio",
    "12 moods,",
    "48 stories.",
    "같은 감정에도 여러 장면이 있습니다.",
    "설레는 마음을 흰 셔츠의 반듯한 칼라에 담기도, 소매 아래 살짝 보이는 시계로 표현하기도 합니다. 감정마다 네 가지 이야기를 만나보세요.",
    "knit",
    "/portfolio",
    "포트폴리오 열기",
  ],
  [
    "One Mood, Two Looks",
    "A shared",
    "feeling.",
    "같은 평온, 두 가지 실루엣.",
    "같은 세이지색 셔츠도 소매를 걷는 높이와 바지의 폭에 따라 다른 리듬이 생깁니다. 열두 감정을 스물네 가지 착장으로 비교해 보세요.",
    "pair",
    "/portfolio",
    "스타일 비교하기",
  ],
  [
    "Behind the Clothes",
    "From sketch",
    "to shape.",
    "종이 위의 선을 옷으로 옮기는 과정.",
    "어깨의 기울기를 그린 뒤 원단을 얹어 봅니다. 평면에서는 보이지 않던 주름과 여백이 몸의 움직임을 따라 달라집니다.",
    "study3",
    "/about#process",
    "제작 과정 보기",
  ],
  [
    "Creative Session",
    "In good",
    "company.",
    "한 벌을 바라보는 여러 시선.",
    "다음 화보의 주제가 ‘여유’라면 어떤 장면이 먼저 떠오를까요? 옷을 만드는 사람의 소매 길이, 사진가의 오후 빛, 입는 사람의 걸음이 하나의 이야기를 만듭니다.",
    "linen",
    "/journal",
    "무드 저널 읽기",
  ],
  [
    "Material Study",
    "Up",
    "close.",
    "한 땀의 간격, 한 겹의 차이.",
    "빛을 머금는 니트와 바랜 데님을 맞대면 색과 함께 촉감의 대비도 보입니다. 소재의 표정은 가까이에서 더 분명해집니다.",
    "study2",
    "/about",
    "디자인 원칙 보기",
  ],
  [
    "Your Next Look",
    "Make it",
    "yours.",
    "당신의 오늘은 어떤 색인가요?",
    "기분을 표현해도, 새로운 분위기로 옮겨가도 좋습니다. 오늘 입고 싶은 옷을 고르는 마지막 기준은 당신입니다.",
    "daily",
    "/portfolio",
    "나와 닮은 이야기 찾기",
  ],
];
export function Pitch() {
  const [i, set] = useState(0),
    [auto, play] = useState(false),
    ref = useRef<HTMLDivElement>(null),
    visible = useInView(ref),
    start = useRef([0, 0]);
  const [category, first, last, headline, body, media, url, cta] = deck[i];
  function go(n: number) {
    play(false);
    set(Math.max(0, Math.min(n, deck.length - 1)));
  }
  useEffect(() => {
    if (!auto || !visible) return;
    const id = setTimeout(() => {
      if (!document.hidden) set((i + 1) % deck.length);
      else play(false);
    }, 8000);
    return () => clearTimeout(id);
  }, [auto, i, visible]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        document.querySelector(".menu,details[open]")
      )
        return;
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [i]);
  return (
    <div
      className="pitch"
      ref={ref}
      role="region"
      aria-label="MOODWEAR 브랜드 피치덱"
      aria-roledescription="슬라이드"
      style={{ "--tone": colors[(i + 3) % 4] } as React.CSSProperties}
    >
      <div className="deckTop">
        <h1>
          Pitch <i>Deck</i>
        </h1>
        <Link href="/about">About Us ↗</Link>
        <Link href="/white-paper">White Paper ↗</Link>
      </div>
      <div
        className="pitchPage"
        key={i}
        onTouchStart={(e) =>
          (start.current = [e.touches[0].clientX, e.touches[0].clientY])
        }
        onTouchEnd={(e) => {
          const dx = start.current[0] - e.changedTouches[0].clientX;
          if (
            Math.abs(dx) > 45 &&
            Math.abs(dx) >
              Math.abs(start.current[1] - e.changedTouches[0].clientY)
          )
            go(i + Math.sign(dx));
        }}
      >
        <div className="pitchCopy">
          <small>
            {num(i)}　/　{category}
          </small>
          <Title>
            {first}
            <br />
            <i>{last}</i>
          </Title>
          <h3>{headline}</h3>
          <p>{body}</p>
          {url && (
            <Link href={url}>
              {cta}
              <ArrowRight />
            </Link>
          )}
        </div>
        <div
          className={
            "pitchArt " +
            (media === "palette"
              ? "fourLooks"
              : media === "pair"
                ? "twoLooks"
                : "")
          }
        >
          {media === "palette" ? (
            moods.map((label, g) => (
              <Link key={label} href={"/collection/" + g}>
                <img src={photo(g * 3 + 1, g % 2)} alt={label} />
                <b style={{ background: colors[g] }}>{label}</b>
              </Link>
            ))
          ) : media === "pair" ? (
            [0, 1].map((s) => (
              <img
                key={s}
                src={photo(10, s)}
                alt={"평온 · " + (s ? "남성" : "여성") + " 스타일"}
              />
            ))
          ) : (
            <img src={base + "/editorial/" + media + ".webp"} alt={headline} />
          )}
        </div>
      </div>
      <div className="deckNav">
        <span aria-live={auto ? "off" : "polite"}>{num(i)} / 11</span>
        <div className="track">
          {deck.map(([label], n) => (
            <button
              key={label}
              aria-current={n === i ? "step" : undefined}
              aria-label={num(n) + " " + label}
              onClick={() => go(n)}
            />
          ))}
        </div>
        <button
          aria-label="이전 슬라이드"
          disabled={!i}
          onClick={() => go(i - 1)}
        >
          <ChevronLeft />
        </button>
        <button aria-pressed={auto} onClick={() => play(!auto)}>
          {auto ? <Pause /> : <Play />}
          {auto ? "일시 정지" : "자동 재생"}
        </button>
        <button
          aria-label="다음 슬라이드"
          disabled={i === 10}
          onClick={() => go(i + 1)}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
export function Portfolio() {
  const [g, group] = useState(-1),
    [id, pick] = useState(-1),
    [s, style] = useState(0),
    [q, search] = useState("");
  const query = q.toLowerCase().trim(),
    visible = files
      .filter((f) => (g < 0 || g === f.group) && (id < 0 || id === f.id))
      .map((f) => ({
        ...f,
        notes: f.notes.filter((n) =>
          [
            names[f.group],
            moods[f.group],
            f.word,
            f.title,
            f.looks[s],
            n.letter + "타입",
            n.name,
            n.copy,
          ]
            .join(" ")
            .toLowerCase()
            .includes(query),
        ),
      }))
      .filter((f) => f.notes.length);
  function clear() {
    group(-1);
    pick(-1);
    search("");
  }
  return (
    <div className="archive">
      <div className="archiveLead">
        <div>
          <small>MOODWEAR®　 /　 STYLE ARCHIVE</small>
          <Title primary>
            Mood
            <br />
            <i>Portfolio</i>
          </Title>
          <h3>같은 기분, 다른 장면.</h3>
          <p>
            네 가지 색에서 출발한 열두 감정과 마흔여덟 이야기.
            <br />
            오늘의 나와 닮은 한 장면을 찾아보세요.
          </p>
          <a href="#files" className="pill">
            아카이브 탐색 <ArrowRight />
          </a>
        </div>
        <div className="contactSheet">
          {[1, 4, 7, 10].map((n, i) => (
            <img key={n} src={photo(n, i % 2)} alt={files[n].word} />
          ))}
        </div>
      </div>
      <div id="files">
        <Title>
          Style <i>files</i>
        </Title>
        <div className="filters">
          <div className="styleSwitch">
            {["여성 스타일", "남성 스타일"].map((label, i) => (
              <button key={i} aria-pressed={i === s} onClick={() => style(i)}>
                {label}
              </button>
            ))}
          </div>
          <input
            type="search"
            aria-label="스타일 검색"
            placeholder="감정, 소재, 장면 검색"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
          <select
            aria-label="감정 선택"
            value={id}
            onChange={(e) => pick(+e.target.value)}
          >
            <option value={-1}>모든 감정</option>
            {files
              .filter((f) => g === -1 || f.group === g)
              .map((f) => (
                <option key={f.id} value={f.id}>
                  {f.word}
                </option>
              ))}
          </select>
        </div>
        <div className="colorFilters">
          {["All", ...names].map((label, i) => (
            <button
              key={label}
              aria-pressed={g === i - 1}
              onClick={() => {
                group(i - 1);
                pick(-1);
              }}
            >
              <span style={{ background: colors[i - 1] || "#222" }} />
              {label}
            </button>
          ))}
        </div>
        <div className="found">
          <span aria-live="polite">
            감정 {visible.length}개　/　이야기{" "}
            {visible.reduce((a, v) => a + v.notes.length, 0)}개
          </span>
          <button onClick={clear}>필터 초기화 ↺</button>
        </div>
        {!visible.length && (
          <p>일치하는 이야기가 없습니다. ‘산책’이나 ‘셔츠’로 검색해 보세요.</p>
        )}
        <div className="moodFiles">
          {visible.map((f) => (
            <div
              className="moodFile"
              key={f.id}
              style={{ "--tone": colors[f.group] } as React.CSSProperties}
            >
              <img
                loading="lazy"
                src={photo(f.id, s)}
                alt={f.word + (s ? " 남성" : " 여성") + " 전신 코디"}
              />
              <div>
                <small>
                  {num(f.id)} / {moods[f.group]}
                </small>
                <h3>{f.word}</h3>
                <b>{f.title}</b>
                <p>{f.looks[s]}</p>
                {f.notes.map((n) => (
                  <details
                    key={n.letter + query}
                    open={query ? true : undefined}
                  >
                    <summary>
                      <b>{n.letter}</b>
                      {n.name}
                    </summary>
                    <p>{n.copy}</p>
                  </details>
                ))}
                <Link href={"/collection/" + f.group}>
                  {names[f.group]} 컬렉션 ↗
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="archiveEnd">
        <Title>
          Your <i>own way.</i>
        </Title>
        <p>
          A–D는 같은 감정을 다르게 입어보는 네 가지 상상입니다. 마음에 드는
          부분만 골라 나만의 조합을 만들어보세요.
        </p>
        <Link href="/mood-check" className="pill">
          무드 체크 <ArrowRight />
        </Link>{" "}
        <Link href="/pitch">Pitch Deck ↗</Link>
      </div>
    </div>
  );
}
