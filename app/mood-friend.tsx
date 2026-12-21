const eye = (x: number) => <ellipse cx={x} cy="40" rx="6" ry="11" />;
const smile = <path d="M31 61 Q50 83 69 61" fill="none" strokeWidth="6" />;
const laugh = (
  <>
    <path d="M28 57 Q50 59 72 57 C71 86 29 86 28 57Z" strokeWidth="3" />
    <path d="M38 72 Q50 63 62 72 Q50 82 38 72" stroke="none" fill="#ff8683" />
  </>
);
const expressions = {
  mood: (
    <>
      {eye(36)}
      {eye(64)}
      {smile}
    </>
  ),
  street: (
    <>
      <path
        d="M21 30L40 36 M79 30L60 36 M37 66 Q56 71 68 57"
        fill="none"
        strokeWidth="7"
      />
      <ellipse cx="34" cy="43" rx="5" ry="7" />
      <ellipse cx="66" cy="43" rx="5" ry="7" />
    </>
  ),
  knit: (
    <>
      <path
        d="M22 43 Q32 23 42 43 M58 43 Q68 23 78 43"
        fill="none"
        strokeWidth="7"
      />
      {laugh}
    </>
  ),
  denim: (
    <>
      <path
        d="M21 39 Q32 49 43 39 M57 39 Q68 49 79 39"
        strokeWidth="6"
        fill="none"
      />
      <ellipse cx="50" cy="64" rx="7" ry="9" />
    </>
  ),
  linen: (
    <>
      <path
        d="M22 37 Q32 55 42 37 M58 37 Q68 55 78 37 M39 61 Q50 72 61 61"
        strokeWidth="6"
        fill="none"
      />
      <path d="M19 54h10 M71 54h10" stroke="#ff9a8f" strokeWidth="7" />
    </>
  ),
  look: (
    <>
      <path d="M31 51C-1 29 25 16 31 30C42 15 63 31 31 51 M69 51C37 29 63 16 69 30C80 15 101 31 69 51" />
      {laugh}
    </>
  ),
  daily: (
    <>
      {eye(33)}
      <path
        d="M57 42 Q68 29 79 42 M33 61 Q55 82 70 54"
        strokeWidth="7"
        fill="none"
      />
    </>
  ),
  journal: (
    <>
      <g fill="none" strokeWidth="5">
        <circle cx="30" cy="41" r="15" />
        <circle cx="70" cy="41" r="15" />
        <path d="M45 40Q50 36 55 40 M40 65Q50 72 60 65" />
      </g>
      <circle cx="34" cy="40" r="5" />
      <circle cx="74" cy="40" r="5" />
    </>
  ),
};
export type Mood = keyof typeof expressions;
export const greetings: Record<Mood, string> = {
  mood: "오늘 기분은 어때요?",
  street: "오늘은 좀 대담하게!",
  knit: "햇살처럼 신나요!",
  denim: "잠깐 쉬어 갈까요?",
  linen: "바람이 참 좋아요.",
  look: "이 룩에 반했어요!",
  daily: "오늘도 가볍게!",
  journal: "어떤 하루였어요?",
};
export function MoodFriend({ mood }: { mood: Mood }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 165">
      <g stroke="#18151a" strokeWidth="4" fill="white" strokeLinecap="round">
        <path d="M72 98L65 140M105 98L119 139" strokeWidth="10" />
        <path d="M72 132Q75 150 69 152H35C24 151 31 130 52 132Z M110 132Q106 151 114 152H147C159 150 149 128 128 132Z" />
        <path
          d="M46 78Q12 86 18 43M128 76Q160 68 155 105"
          fill="none"
          strokeWidth="8"
        />
        <path d="M17 52Q1 44 5 27Q9 19 14 31Q12 12 20 15L23 30Q31 14 35 23L30 38Q47 31 39 45Q31 56 17 52Z M148 97Q165 92 170 109Q177 129 165 119Q160 136 154 120Q144 132 145 113Q136 119 137 109Z" />
      </g>
      <g transform="translate(33 9) rotate(-9 55 55) scale(1.12)">
        <path fill="#ff605b" d="M50 50H7C-9 19 19-9 50 7Z" />
        <path fill="#ffcf36" d="M50 50V7C81-9 109 19 93 50Z" />
        <path fill="#5399fa" d="M50 50H7C-9 81 19 109 50 93Z" />
        <path fill="#42d799" d="M50 50V93C81 109 109 81 93 50Z" />
        <g
          key={mood}
          className="expression"
          stroke="#171519"
          fill="#171519"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {expressions[mood]}
        </g>
        <path
          d="M50 7C81-9 109 19 93 50C109 81 81 109 50 93C19 109-9 81 7 50C-9 19 19-9 50 7Z"
          fill="none"
          stroke="#111"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}
