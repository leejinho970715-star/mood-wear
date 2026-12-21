import { items, moods } from "../data";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const page = (await params).path?.[0];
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
    ..."mood-check result shop search wishlist bag my about white-paper journal collection lookbook"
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
