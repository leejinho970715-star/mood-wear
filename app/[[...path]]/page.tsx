import { items, moods } from "../data";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const page = (await params).path?.[0];
  if (page === "pitch")
    return {
      title: "Pitch Deck — MOODWEAR",
      description:
        "무드웨어의 브랜드 철학과 네 가지 무드, 제작 과정을 담은 11장 브랜드 피치덱.",
    };
  if (page === "portfolio")
    return {
      title: "Portfolio — MOODWEAR",
      description:
        "네 가지 컬러와 열두 감정에서 출발한 48가지 스타일 이야기. 여성·남성 화보를 비교하고 취향을 탐색하세요.",
    };
  if (page === "white-paper")
    return {
      title: "White Paper — MOODWEAR",
      description:
        "무드웨어의 디자인 원칙과 추천 방식, 상품과 플랫폼 확장 계획을 소개하는 브랜드 백서입니다.",
    };
  if (page === "about")
    return {
      title: "About Us — MOODWEAR",
      description:
        "감정에서 출발한 색과 소재가 한 벌의 옷이 되는 과정을 만나보세요.",
    };
  return {};
}
export function generateStaticParams() {
  return [
    { path: [] },
    ..."mood-check result shop search wishlist bag my about white-paper pitch portfolio journal collection lookbook"
      .split(" ")
      .map((page) => ({ path: [page] })),
    ...["journal", "collection", "lookbook"].flatMap((page) =>
      moods.map((_, i) => ({ path: [page, String(i)] })),
    ),
    ...items.map((item) => ({ path: ["product", String(item.id)] })),
  ];
}
export default function Page() {
  return null;
}
