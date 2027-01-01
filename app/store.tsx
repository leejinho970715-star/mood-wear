"use client";
import { useEffect, useRef, useState } from "react";
import { Title } from "./title";
import { AboutUs, WhitePaper } from "./brand";
import { Pitch, Portfolio } from "./showcase";
import { Cover } from "./cover";
import "./edit-fit.css";
import { outfit } from "./outfit.mjs";
import { MoodFriend } from "./mood-friend";
import { LookSlider } from "./slider";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowDown,
  ArrowUpRight,
  Heart,
  ShoppingBag,
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  items,
  colors,
  names,
  moods,
  words,
  style,
  looks,
  titles,
  articles,
  rank,
} from "./data";
function stillMood(index:number){
 return <><style>{` .stillMood{display:none}@media(prefers-reduced-motion:reduce){.meterReply,.meterReply *,.meterReply *::before,.meterReply *::after{animation:none!important;transition:none!important}.meterReply .stillMood{display:inline;font-weight:700}}`}</style><strong className="stillMood">{["강렬함","설렘","차분함","평온함"][index]} · </strong></>
}
const moodFaces = ["street", "knit", "denim", "linen"] as const;
const details = [
  "재킷 지퍼를 목까지 올려 보세요. 칼라가 얼굴선을 또렷하게 잡아줘요.",
  "니트 앞단만 데님에 살짝 넣어 보세요. 허리선이 드러나 한결 경쾌해요.",
  "데님 밑단이 운동화 위에 살짝 접히게 입어 보세요. 후디의 여유로운 핏과 잘 어울려요.",
  "린넨 셔츠 소매를 두 번 걷어 보세요. 손목이 살짝 보이면 더 시원해 보여요.",
];

function OutfitEdit({mood}:{mood:number}){
  const host=useRef<HTMLDivElement>(null)
  useEffect(()=>{if(host.current)return outfit(host.current,["강렬함","설렘","차분함","평온함"][mood],base)},[mood])
  return <div id="style-edit" className="outfit-host" ref={host} />
}
function ResultStylist({ mood }: { mood: number }) {
  const [detail, showDetail] = useState(false);
  return (
    <button
      type="button"
      className="meterReply resultStylist"
      style={{ "--tone": colors[mood] } as React.CSSProperties}
      onClick={() => showDetail(!detail)}
    >
      <MoodFriend mood={moodFaces[mood]} />
      <span role="status" key={Number(detail)}>{stillMood(mood)}
        {detail ? details[mood] : style[mood]}
        <small>{detail ? "추천 코디 다시 보기" : "스타일링 팁 더 보기"} ↻</small>
      </span>
    </button>
  );
}

const links = {
  "mood-check": "Mood Check",
  shop: "Shop",
  lookbook: "Lookbook",
  portfolio: "Portfolio",
  journal: "Mood Journal",
  about: "About Us",
  pitch: "Pitch Deck",
  "white-paper": "White Paper",
};
const money = (v: number) => "₩" + v.toLocaleString("ko-KR");
function useList<T>(key: string) {
  const [list, set] = useState<T[]>([]);
  useEffect(() => {
    try {
      const a = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(a)) set(a);
    } catch {}
  }, [key]);
  return [
    list,
    (a: T[]) => {
      set(a);
      try {
        localStorage.setItem(key, JSON.stringify(a));
      } catch {
        alert("브라우저 저장 공간을 확인해 주세요.");
      }
    },
  ] as const;
}
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default function Store() {
  const topButton = useRef<HTMLButtonElement>(null);
  const path = usePathname(),
    [, page, num] = path.replace(/\/$/, "").split("/"),
    home = !page,
    n = Number(num),
    detail = !!names[n],
    prod = items[n];
  const [xy, point] = useState([25, 75]),
    [target, shift] = useState(-1),
    [prefs, setPrefs] = useState([0, 0, 0, 0]),
    [solid, setSolid] = useState(false),
    [menu, open] = useState(false),
    [query, search] = useState(""),
    [size, fit] = useState("M"),
    [variant, color] = useState(0);
  const [wish, W] = useList<number>("mw-wish"),
    [bag, B] = useList<{ id: number; size: string; c: number }>("mw-bag"),
    [logs, L] = useList<string>("mw-record"),
    [fav, F] = useList<number>("mw-fav");
  const current = +(xy[0] >= 50) + 2 * +(xy[1] < 50),
    m = target < 0 ? current : target,
    order = [m, 0, 1, 2, 3].filter((a, i, r) => r.indexOf(a) === i),
    sorted = rank(m, prefs, current).filter(
      (t) => !prefs[3] || t.price <= prefs[3] * 100000,
    );
  function select(i: number) {
    window.dispatchEvent(new Event("lab-mood-select"));
    point([i % 2 ? 75 : 25, i > 1 ? 25 : 75]);
    shift(-1);
  }
  useEffect(() => {
    window.dispatchEvent(new Event("lab-route"));
    open(false);
    color(0);
    fit("M");
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
    function scroll() {
      const root = document.documentElement;
      const distance = Math.max(0, root.scrollHeight - root.clientHeight);
      const progress = distance
        ? Math.max(0, Math.min(1, scrollY / distance))
        : 0;
      const button = topButton.current;
      if (button) {
        button.hidden =
          scrollY <= Math.min(360, innerHeight * 0.5, distance * 0.3) ||
          !distance;
        button.style.setProperty("--read", progress * 100 + "%");
      }
      setSolid(
        (document.querySelector(".stage")?.getBoundingClientRect().bottom ??
          0) <= 76,
      );
      document.documentElement.style.setProperty(
        "--offset",
        Math.min(innerHeight, scrollY) * 0.22 + "px",
      );
    }
    scroll();
    const observer = new ResizeObserver(scroll);
    observer.observe(document.body);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      observer.disconnect();
    };
  }, [path]);
  const nav = Object.entries(links).map(([url, label]) => (
    <Link key={url} href={"/" + url} onClick={() => open(false)}>
      {label}
    </Link>
  ));
  const dots = (active: number, fn: (i: number) => void) => (
    <div className="dots">
      {colors.map((c, i) => (
        <button
          key={c}
          aria-label={names[i]}
          aria-pressed={active === i}
          style={{ background: c }}
          onClick={() => fn(i)}
        />
      ))}
    </div>
  );
  const hero = <Cover select={select} />;
  function heart(id: number) {
    return (
      <button
        aria-label="위시리스트"
        aria-pressed={wish.includes(id)}
        onClick={() =>
          W(wish.includes(id) ? wish.filter((x) => x !== id) : [...wish, id])
        }
      >
        <Heart fill={wish.includes(id) ? "var(--m)" : "none"} />
      </button>
    );
  }
  function grid(data: typeof items) {
    return data.length ? (
      <div className="products">
        {data.map((t) => (
          <article key={t.id}>
            <Link href={"/product/" + t.id}>
              <div className="overflow-hidden">
                <img
                  loading="lazy"
                  src={base + "/p" + t.id + ".webp"}
                  alt={t.name}
                />
              </div>
              <b>{t.name}</b>
              <br />
              {money(t.price)}
              <p>{words[t.m]}</p>
            </Link>
            {heart(t.id)}
          </article>
        ))}
      </div>
    ) : (
      <p>
        표시할 상품이 없습니다.{" "}
        <Link href="/shop" onClick={() => setPrefs([0, 0, 0, 0])}>
          전체 상품 보기 →
        </Link>
      </p>
    );
  }
  function model(i: number) {
    return (
      <img
        className="model"
        src={base + "/l" + i + ".webp"}
        alt={moods[i] + " 스타일링"}
      />
    );
  }
  function reaction(index: number, desired = false) {
    const face = moodFaces[index];
    const message = desired
      ? ["레드로 힘을 더해 볼까요?", "햇살 같은 옐로를 입어요!", "포근한 블루에 기대 봐요.", "그린으로 여유를 입어요."][index]
      : ["심장이 쿵쿵 뛰어요!", "신나서 발끝이 들썩여요!", "잠깐 쉬어 갈까요?", "마음이 잔잔해요."][index];
    return (
      <div className="meterReply" style={{ "--tone": colors[index] } as React.CSSProperties}>
        <MoodFriend mood={face} />
        <div role="status">
          <span key={face}>{stillMood(index)}{message}</span>
        </div>
      </div>
    );
  }
  const check = (
    <div className="pair studio">
      <div className="board">
        <Title>
          Mood <i>Meter</i>
        </Title>
        <p>지금 기분에 가까운 곳으로 얼굴을 옮겨보세요.</p>
        {reaction(current)}
        <div className="axis">↑ 높은 에너지</div>
        <div
          className="meter"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            move(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e);
          }}
        >
          {colors.map((c, i) => (
            <div
              key={c}
              style={
                {
                  "--zone": ["#ff7166", "#ffda43", "#7fb1ff", "#63dda7"][i],
                } as React.CSSProperties
              }
            >
              <strong>{moods[i]}</strong>
              {words[i]}
            </div>
          ))}
          <span className="guideX" style={{ left: xy[0] + "%" }} />
          <span className="guideY" style={{ bottom: xy[1] + "%" }} />
          <i
            style={{
              left: xy[0] + "%",
              bottom: xy[1] + "%",
              backgroundColor: ["#ff8377", "#ffdd43", "#9ac6ff", "#80ebb2"][
                current
              ],
            }}
          >
            <svg viewBox="0 0 48 48" key={current} aria-hidden="true">
              <g fill="#111">
                <ellipse cx="16" cy="19" rx="3" ry="5" />
                <ellipse cx="32" cy="19" rx="3" ry="5" />
              </g>
              <path
                d={
                  [
                    "M16 34Q24 26 32 34 M11 10L20 14 M28 14L37 10",
                    "M12 28Q24 46 36 28Z",
                    "M17 32H31",
                    "M15 29Q24 38 33 29",
                  ][current]
                }
                fill={current === 1 ? "#111" : "none"}
                stroke="#111"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </i>
        </div>
        <div className="axis flex justify-between">
          <span>← 불쾌</span>↓ 낮은 에너지<span>유쾌 →</span>
        </div>
        {["유쾌도", "에너지"].map((s, i) => (
          <label key={s}>
            {s}
            <input
              type="range"
              value={xy[i]}
              onChange={(e) =>
                point(xy.map((v, j) => (i === j ? +e.target.value : v)))
              }
            />
            <output>{xy[i]}</output>
          </label>
        ))}
      </div>
      <div className="mix">
        <div className="modes">
          <button aria-pressed={target < 0} onClick={() => shift(-1)}>
            Express My Mood<small>지금 감정 표현하기</small>
          </button>
          <button
            aria-pressed={target >= 0}
            onClick={() => shift((current + 1) % 4)}
          >
            Shift My Mood<small>원하는 분위기 고르기</small>
          </button>
        </div>
        {target >= 0 && (
          <>
            <div className="flex items-center gap-5">
              원하는 무드{dots(m, shift)}
            </div>
            {reaction(m, true)}
          </>
        )}
        <div className="preview" key={m} aria-live="polite">
          <img
            src={base + "/" + (m ? "cover" + m : "main") + ".webp"}
            alt={moods[m] + " 화보"}
          />
          <div>
            <Title>{moods[m]}</Title>
            {words[m]}
          </div>
        </div>
        <p>{style[m]}</p>
        <p className="palette">
          {[
            [colors[0], "#181818", "#bbb"],
            [colors[1], "#fffadf", "#ff8434"],
            [colors[2], "#aaa", "#1d2949"],
            [colors[3], "#debd97", "#fffcec"],
          ][m].map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
          추천 컬러 ·{" "}
          {
            [
              "레드 / 블랙 / 실버",
              "옐로 / 크림 / 오렌지",
              "블루 / 그레이 / 네이비",
              "세이지 / 베이지 / 아이보리",
            ][m]
          }
        </p>
        <div className="options">
          {[
            ["스타일", "미니멀", "스트리트"],
            ["목적", "외출", "휴식"],
            ["계절", "봄·여름", "가을·겨울"],
            ["예산", "10만원 이하", "20만원 이하"],
          ].map((a, i) => (
            <select
              aria-label={a[0]}
              key={i}
              value={prefs[i]}
              onChange={(e) =>
                setPrefs(prefs.map((v, j) => (j === i ? +e.target.value : v)))
              }
            >
              {a.map((v, j) => (
                <option key={v} value={j}>
                  {v}
                </option>
              ))}
            </select>
          ))}
        </div>
        <Link className="pill" href="/result">
          추천 코디 보기 <ArrowRight />
        </Link>
      </div>
    </div>
  );
  function move(e: React.PointerEvent<HTMLDivElement>) {
    let r = e.currentTarget.getBoundingClientRect();
    point(
      [(e.clientX - r.left) / r.width, (r.bottom - e.clientY) / r.height].map(
        (x) => Math.round(Math.min(1, Math.max(0, x)) * 100),
      ),
    );
  }
  function gallery(type: string, label: string) {
    return (
      <>
        <Title>
          {type === "collection" ? (
            <>
              Mood <i>Collections</i>
            </>
          ) : (
            <>
              {label.split(" ")[0]} <i>{label.split(" ")[1]}</i>
            </>
          )}
        </Title>
        {type === "lookbook" ? (
          <LookSlider key={m} order={order} />
        ) : (
          <div className={"gallery " + type}>
            {order.map((i) => (
              <Link key={i} href={"/" + type + "/" + i}>
                {model(i)}
                <div
                  className="frost"
                  style={{ "--tone": colors[i] } as React.CSSProperties}
                >
                  <small>
                    0{i + 1} / {names[i]}
                  </small>
                  <h3>{type === "journal" ? titles[i] : moods[i]} </h3>
                  <ArrowRight />
                </div>
              </Link>
            ))}
          </div>
        )}
      </>
    );
  }
  const about = (
    <div className="about">
      <Title>
        WE DON'T DRESS YOU.
        <br />
        WE DRESS YOUR MOOD.
      </Title>
      당신의 감정은 숨겨야 할 것이 아니라, 당신을 표현할 수 있는 하나의
      색입니다.<p>MOODWEAR® — 오늘의 감정을 입다.</p>
      <div className="shape-stream" aria-hidden="true">
        <div>
          {[0, 1].map((copy) => (
            <svg key={copy} viewBox="0 0 1200 80">
              <circle cx="50" cy="40" r="31" fill="#f26e62" />
              <path
                fill="#f7c846"
                d="M150 4Q154 38 187 40Q154 43 150 76Q146 43 113 40Q146 37 150 4"
              />
              <rect
                x="222"
                y="12"
                width="56"
                height="56"
                rx="13"
                fill="#69d3a2"
                transform="rotate(16 250 40)"
              />
              <path fill="#739ff7" d="M316 68V42a34 34 0 0 1 68 0v26Z" />
              <g fill="#f26e62">
                {[0, 45, 90, 135].map((a) => (
                  <rect
                    key={a}
                    x="439"
                    y="5"
                    width="22"
                    height="70"
                    rx="11"
                    transform={`rotate(${a} 450 40)`}
                  />
                ))}
              </g>
              <circle
                cx="550"
                cy="40"
                r="23"
                fill="none"
                stroke="#f7c846"
                strokeWidth="17"
              />
              <path fill="#69d3a2" d="M614 64L650 7L686 64Z" />
              <rect
                x="715"
                y="22"
                width="70"
                height="36"
                rx="18"
                fill="#739ff7"
                transform="rotate(-32 750 40)"
              />
              <path
                fill="#f26e62"
                d="M850 72L822 44C799 18 834 -4 850 20C866 -4 901 18 878 44Z"
              />
              <path fill="#f7c846" d="M950 5L983 40L950 75L917 40Z" />
              <g fill="#69d3a2">
                {[-15, 15].flatMap((x) =>
                  [-15, 15].map((y) => (
                    <circle
                      key={x + "," + y}
                      cx={1050 + x}
                      cy={40 + y}
                      r="17"
                    />
                  )),
                )}
              </g>
              <path
                fill="#739ff7"
                fillRule="evenodd"
                d="M1150 7a33 33 0 1 1 0 66a33 33 0 1 1 0-66M1150 18Q1153 37 1172 40Q1153 43 1150 62Q1147 43 1128 40Q1147 37 1150 18"
              />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
  const journal = gallery("journal", "Mood Journal"),
    look = gallery("lookbook", "Mood Lookbook"),
    picks = (
      <>
        <Title>
          Today’s <i>Mood Picks</i>
        </Title>
        <div className="own-edit" id="own-edit"><b>MOODWEAR · 자체 컬렉션</b><a href="#style-edit">무신사 추천 보기 →</a></div>{grid(sorted.slice(0, 4))}
      </>
    );
  function content() {
    switch (page) {
      case "mood-check":
        return check;
      case "result":
        return (
          <>
            <Title>
              {moods[m]} / {words[m]}
            </Title>
            <ResultStylist key={m} mood={m} /><div className="mood-save-actions">
            <button
              className="pill"
              onClick={() => {
                L([
                  new Date().toLocaleDateString("ko-KR") +
                    " | " +
                    words[current] +
                    " → " +
                    moods[m] +
                    " · " +
                    style[m],
                  ...logs,
                ]);
                alert("My Mood에 저장했습니다.");
              }}
            >
              무드 저장
            </button>{" "}
            <Link href="/my">My Mood ↗</Link></div>
            <WhyOutfit mood={m} prefs={prefs} /><OutfitEdit mood={m} />
            {picks}
            <Link href={"/lookbook/" + m}>전체 룩 보기 →</Link>
          </>
        );
      case "shop":
      case "search":
        return (
          <>
            <Title>{page === "shop" ? "Shop" : "Search"}</Title>
            {page === "shop" && (<div className="own-edit" id="own-edit"><b>MOODWEAR · 자체 컬렉션</b><a href="#style-edit">무신사 추천 보기 →</a></div>)}
            {page === "search" ? (
              <input
                autoFocus
                placeholder="상품명 또는 감정 검색"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            ) : (
              dots(m, select)
            )}
            {grid(
              page === "shop"
                ? sorted
                : items.filter((t) =>
                    (t.name + words[t.m] + names[t.m])
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                  ),
            )}
          {page === "shop" && <OutfitEdit mood={m} />}</>
        );
      case "wishlist":
        return (
          <>
            <Title>Wishlist</Title>
            {grid(items.filter((t) => wish.includes(t.id)))}
          </>
        );
      case "product":
        if (prod)
          return (
            <div className="pair">
              <img
                style={{ filter: variant ? "grayscale(1)" : "none" }}
                src={base + "/p" + n + ".webp"}
                alt={prod.name}
              />
              <div>
                <Title>{prod.name}</Title>
                {money(prod.price)} {heart(n)}
                <p>{words[prod.m]}</p>
                <p>{style[prod.m]}</p>
                <select
                  aria-label="색상"
                  value={variant}
                  onChange={(e) => color(+e.target.value)}
                >
                  <option value="0">Original</option>
                  <option value="1">Mono</option>
                </select>
                <select
                  aria-label="사이즈"
                  value={size}
                  onChange={(e) => fit(e.target.value)}
                >
                  {["S", "M", "L", "XL"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <button
                  className="pill"
                  onClick={() => {
                    B([...bag, { id: n, size, c: variant }]);
                    alert("쇼핑백에 담았습니다.");
                  }}
                >
                  쇼핑백 담기
                </button>{" "}
                <Link href="/bag">쇼핑백 →</Link>
              </div>
            </div>
          );
        break;
      case "bag":
        return (
          <>
            <Title>Shopping Bag</Title>
            {bag.length ? (
              <>
                {bag.map((a, i) => (
                  <p key={i}>
                    <Link href={"/product/" + a.id}>
                      {items[a.id].name} / {a.size} /{" "}
                      {a.c ? "Mono" : "Original"} · {money(items[a.id].price)}
                    </Link>{" "}
                    <button onClick={() => B(bag.filter((_, j) => i !== j))}>
                      삭제
                    </button>
                  </p>
                ))}
                <button
                  className="pill"
                  onClick={() =>
                    alert("데모 주문 완료 · 실제 결제는 발생하지 않습니다.")
                  }
                >
                  {money(bag.reduce((s, t) => s + items[t.id].price, 0))} 데모
                  결제
                </button>
              </>
            ) : (
              "쇼핑백이 비어 있습니다."
            )}
          </>
        );
      case "my":
        return (
          <>
            <Title>My Mood</Title>현재 {words[current]}
            <p>
              {moods.map((s, i) => (
                <span key={s} style={{ color: colors[i] }}>
                  {s} {logs.filter((l) => l.includes(s)).length}　
                </span>
              ))}
            </p>
            {!logs.length && "저장한 기록이 없습니다."}
            {logs.map((l, i) => (
              <p key={i}>
                {l}{" "}
                <button onClick={() => L(logs.filter((_, j) => j !== i))}>
                  삭제
                </button>
              </p>
            ))}
            <h3>즐겨찾기 코디</h3>
            {fav.map((i) => (
              <Link key={i} href={"/lookbook/" + i}>
                {moods[i]} ↗　
              </Link>
            ))}
          </>
        );
      case "pitch":
        return <Pitch />;
      case "portfolio":
        return <Portfolio />;
      case "about":
        return (
          <>
            <AboutUs />
            {about}
          </>
        );
      case "white-paper":
        return <WhitePaper />;
      case "journal":
      case "collection":
      case "lookbook":
        if (!num)
          return page === "journal"
            ? journal
            : page === "lookbook"
              ? look
              : gallery(page, "Collections");
        if (detail)
          return (
            <>
              <div className="pair">
                {model(n)}
                <div>
                  {names[n]} / {moods[n]}
                  <Title>{page === "journal" ? titles[n] : words[n]}</Title>
                  <p>{page === "journal" ? articles[n] : style[n]}</p>
                  <button
                    className="pill"
                    onClick={() =>
                      F(
                        fav.includes(n)
                          ? fav.filter((a) => a !== n)
                          : [...fav, n],
                      )
                    }
                  >
                    {fav.includes(n) ? "즐겨찾기 삭제" : "코디 즐겨찾기"}
                  </button>
                </div>
              </div>
              <OutfitEdit mood={n} /><Title>Shop the Look</Title><div className="own-edit" id="own-edit"><b>MOODWEAR · 자체 컬렉션</b><a href="#style-edit">무신사 추천 보기 →</a></div>
              {grid(
                page === "collection"
                  ? items.filter((t) => t.m === n)
                  : looks[n].map((id) => items[id]),
              )}
            </>
          );
    }
    return <Link href="/">페이지를 찾을 수 없습니다. 홈으로 →</Link>;
  }
  return (
    <MotionConfig reducedMotion="user">
      <main style={{ "--m": colors[m] } as React.CSSProperties}>
        <header className={solid || !home || menu ? "solid" : ""}>
          <Link href="/">
            <img
              src={
                base +
                (solid || !home || menu ? "/logo.svg" : "/logo-light.svg")
              }
              alt="MOODWEAR"
            />
          </Link>
          <nav>
            {nav.slice(0, 5)}
            <details
              className="brandMenu"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget))
                  e.currentTarget.open = false;
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.currentTarget.open = false;
                  e.currentTarget.querySelector("summary")?.focus();
                }
              }}
            >
              <summary>Brand</summary>
              <div
                onClick={(e) =>
                  e.currentTarget.closest("details")?.removeAttribute("open")
                }
              >
                {nav.slice(5)}
              </div>
            </details>
          </nav>
          <aside>
            <Link aria-label="검색" href="/search">
              <Search />
            </Link>
            <Link aria-label="위시리스트" href="/wishlist">
              <Heart />
            </Link>
            <Link aria-label="쇼핑백" href="/bag">
              <ShoppingBag />
              {bag.length || ""}
            </Link>
            <Link className="my" href="/my">
              My Mood <ArrowRight />
            </Link>
            <button
              aria-label="메뉴"
              aria-expanded={menu}
              onClick={() => open(!menu)}
            >
              {menu ? (
                <>
                  Close <X />
                </>
              ) : (
                <>
                  Menu <Menu />
                </>
              )}
            </button>
          </aside>
        </header>
        {menu && (
          <div className="menu" onClick={() => open(false)}>
            <div className="flex gap-6">
              <Link href="/search">검색</Link>
              <Link href="/wishlist">위시리스트</Link>
              <Link href="/bag">쇼핑백</Link>
            </div>
            {nav}
            <Link href="/my">My Mood</Link>
          </div>
        )}
        {home ? hero : null}
        {(home
          ? [
              check,
              gallery("collection", "Collections"),
              <><OutfitEdit mood={m} />{picks}</>,
              look,
              <>
                <div className="tape" aria-hidden="true">
                  {[0, 1].map((i) => (
                    <div key={i}>
                      Wear Your Mood <b>✳</b> Intense <i>●</i> Vibrant <b>✷</b>{" "}
                      Soft <i>◆</i> Serene <b>✿</b>
                    </div>
                  ))}
                </div>
                {journal}
              </>,
              about,
            ]
          : [content()]
        ).map((a, i) => (
          <motion.section
            key={path + i}
            id={home && i === 0 ? "check" : undefined}
            initial={{ opacity: 0.22, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px 140px 0px" }}
            transition={{ duration: 0.52 }}
          >
            {a}
          </motion.section>
        ))}
        <footer>
          <Link href="/">MOODWEAR®</Link>
          {nav}
          <Link href="/my">My Mood</Link>
          <div className="brand-purpose"><div><b>Wear your mood</b><div className="brand-info"><p>MOOD WEAR는 오늘의 감정을 옷으로 표현해 보는 패션 포트폴리오입니다.</p><p>무드미터에서 지금 느끼는 감정이나 원하는 분위기를 색으로 고르고, 그 무드에 어울리는 자체 컬렉션을 둘러보세요.</p><p>같은 기분도 여러 가지 스타일로 표현할 수 있어요. 무신사 추천 코너에서 다른 브랜드의 제품과 코디를 비교해 보세요.</p><div className="brand-credits"><strong>© 2026 MOOD WEAR. All rights reserved.</strong><span>Designed &amp; Developed By EungyuLee</span><span>문의 : <a href="mailto:leejinho970715@gmail.com">leejinho970715@gmail.com</a></span></div><p className="brand-notice">MOOD WEAR는 무신사 입점 상품을 소개하는 비공식 개인 포트폴리오입니다.<br />무신사 및 소개된 입점 브랜드와 제휴한 서비스가 아닙니다.<br />그러나 향후 정식으로 브랜드 런칭과 제휴 성공 절차를 목표로 준비하고 있습니다.</p></div></div><details><summary>패밀리 사이트</summary><a href="https://www.musinsa.com/" target="_blank" rel="noopener noreferrer">무신사 홈 ↗</a></details></div>
        </footer>
        <button
          ref={topButton}
          hidden
          className="quickTop"
          type="button"
          aria-label="페이지 맨 위로 이동"
          onClick={() => {
            document
              .querySelector<HTMLAnchorElement>("header > a")
              ?.focus({ preventScroll: true });
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            });
          }}
        >
          <ArrowUp aria-hidden="true" />
          TOP
        </button>
      </main>
    </MotionConfig>
  );
}

function WhyOutfit({ mood, prefs }: { mood: number; prefs: number[] }) {
  const theme = ["강렬함", "설렘", "차분함", "평온함"][mood];
  const chosen: string[] = [];
  if (prefs[0] === 1) chosen.push("미니멀 취향이라 클래식 셔츠와 와이드 팬츠에 가중치를 줬어요.");
  if (prefs[0] === 2) chosen.push("스트리트 취향이라 셸 재킷과 릴랙스드 후디에 가중치를 줬어요.");
  if (prefs[1] === 1) chosen.push("외출 목적이라 클래식 셔츠와 로우 스니커즈에 가중치를 줬어요.");
  if (prefs[1] === 2) chosen.push("휴식 목적이라 리브 니트와 릴랙스드 후디에 가중치를 줬어요.");
  if (prefs[2] === 1) chosen.push("봄·여름 계절이라 클래식 셔츠, 와이드 팬츠, 로우 스니커즈를 앞쪽으로 정렬했어요.");
  if (prefs[2] === 2) chosen.push("가을·겨울 계절이라 셸 재킷, 리브 니트, 릴랙스드 후디를 앞쪽으로 정렬했어요.");
  if (prefs[3]) chosen.push(`예산 ${prefs[3] * 10}만원 이하인 자체 컬렉션 아이템만 남겼어요.`);
  return (
    <section aria-label="추천 이유" style={{ background: "#fffdf8", border: "1px solid #eadfce", borderRadius: 22, padding: "22px 24px", margin: "26px 0 8px", boxShadow: "0 14px 36px rgba(84,60,35,.08)" }}>
      <h2 style={{ fontFamily: "Georgia,serif", fontSize: 26, margin: "0 0 12px" }}>왜 이 코디인가요?</h2>
      <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.75, color: "#4b4238" }}>
        <li><b>{theme}({moods[mood]}) 무드</b>를 골라 {names[mood]} 색감의 아이템을 가장 크게 반영했어요. {style[mood]}</li>
        <li>아래 무신사 Mood Picks는 {theme} 테마로 미리 묶어 둔 상의·하의·신발 후보 중에서 골라요. ‘단정하게’나 ‘활동적으로’를 누르면 그렇게 표시된 아이템에 가중치를 주고, ‘다른 조합 보기’는 다음 후보 조합을 보여줘요.</li>
        <li>자체 컬렉션 순위는 같은 무드 그룹을 우선하고, 미리 묶어 둔 룩 아이템과 현재 무드미터 위치의 색 그룹을 함께 반영해요.{chosen.length ? " " + chosen.join(" ") : " 취향·계절·예산을 고르지 않아 무드 중심으로 정렬했어요. 홈에서 고르면 그 선택도 순위에 반영돼요."}</li>
      </ul>
    </section>
  );
}
