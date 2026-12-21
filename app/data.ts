export const colors = ["#D94848", "#F4CB45", "#507DBB", "#83A88B"],
  names = ["Red", "Yellow", "Blue", "Green"],
  moods = ["Intense", "Vibrant", "Soft", "Serene"],
  words = [
    "긴장 강렬함 역동성",
    "설렘 즐거움 활기",
    "피로 차분함 나른함",
    "안정 평온 여유",
  ],
  style = [
    "선명한 나일론 재킷과 블랙 카고 팬츠로 힘 있는 실루엣을 만들어 보세요.",
    "포근한 옐로 니트에 크림 데님을 더해 발걸음을 가볍게.",
    "넉넉한 코튼 후디와 워싱 데님으로 몸에 여백을 주세요.",
    "세이지 린넨 셔츠와 베이지 팬츠로 느긋한 오후를 입어 보세요.",
  ],
  looks = [
    [0, 4, 6],
    [9, 13, 14],
    [18, 21, 22],
    [27, 28, 30],
  ];
export const titles = [
    "오늘의 감정을 입는다는 것",
    "색으로 표현하는 나의 하루",
    "나를 편안하게 만드는 실루엣",
    "감정과 자기표현의 관계",
  ],
  articles = [
    "아침에 옷장 앞에서 잠시 멈춰 보세요. 오늘의 긴장을 숨기고 싶은가요, 선명하게 드러내고 싶은가요? 빨간 재킷의 지퍼를 끝까지 올리면 목을 감싸는 칼라가 단단한 윤곽을 만듭니다. 같은 옷도 지퍼를 내리고 소매를 걷으면 한결 자유로운 표정이 됩니다.",
    "햇빛을 닮은 노랑을 얼마나 넓게 쓸지는 하루의 일정에 따라 달라집니다. 약속이 있는 날에는 니트를 단독으로, 조용한 시간이 필요한 날에는 셔츠 아래로 노란 소매만 살짝 내밀어 보세요.",
    "편안함을 찾을 때는 사이즈 표보다 먼저 어깨선을 살펴보세요. 어깨 아래로 떨어지는 봉제선과 넓은 암홀은 팔을 움직일 때 여유를 줍니다. 밑단이 신발 위에 살짝 접히는 데님으로 부드러운 선을 이어 보세요.",
    "차분한 초록에도 여러 표정이 있습니다. 빳빳하게 다린 셔츠는 정돈된 인상을, 구김이 자연스럽게 남은 린넨은 여유를 전합니다. 오늘 남기고 싶은 인상에 따라 옷감의 결을 선택해 보세요.",
  ];
export const items = Array.from({ length: 32 }, (_, id) => {
  let m = id >> 3,
    k = id % 8;
  return {
    id,
    m,
    k,
    name:
      ["Scarlet", "Butter", "Ocean", "Sage"][m] +
      " " +
      [
        "Shell Jacket",
        "Rib Knit",
        "Relaxed Hoodie",
        "Classic Shirt",
        "Wide Pants",
        "Straight Denim",
        "Low Sneakers",
        "Utility Bag",
      ][k],
    price: [179, 89, 99, 79, 119, 129, 139, 69][k] * 1000,
  };
});
export function rank(m: number, p: number[], current: number) {
  function score({ k, m: t, price }: (typeof items)[number]) {
    return (
      +(m === t) * 30 +
      +(current === t) * 2 +
      +looks[m].includes(t * 8 + k) * 3 +
      [
        k === 3 || k === 4,
        k === 0 || k === 2,
        k === 3 || k === 6,
        k === 1 || k === 2,
      ].reduce((s, v, i) => s + (p[i >> 1] === (i % 2) + 1 && v ? 5 : 0), 0) +
      (p[2] === 1 && [3,4,6].includes(k) || p[2] === 2 && [0,1,2].includes(k) ? 8 : 0)
    );
  }
  return [...items].sort((a, b) => score(b) - score(a));
}
