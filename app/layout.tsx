import Script from "next/script";
import "./style.css";
import Store from "./store";
const description =
  "오늘의 감정을 입다. 무드미터로 지금의 감정과 원하는 분위기에 어울리는 컬렉션과 스타일링을 찾아보세요.";
const shareImage = {
  url: "/og.jpg?v=2",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "MOODWEAR — 빨강, 노랑, 파랑, 초록 네 가지 무드를 담은 패션 화보",
};
export const metadata = {
  verification: {
    google: "4gqcY8VKXoFV2Ivc0zIj8YERD2zuq1ypm4NwhUWCjb8",
  },
  metadataBase: new URL('https://mood-wear.vercel.app'),
  alternates: { canonical: '/' },
  title: "MOODWEAR 무드웨어 | 감정으로 찾는 패션 스타일링",
  description,
  openGraph: {
    url: 'https://mood-wear.vercel.app/',
    type: "website",
    locale: "ko_KR",
    description,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", images: [shareImage] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css" />
      </head>
      <body>
        <Script src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/metrics.js"} strategy="afterInteractive" />
        <Store />
        {children}
      </body>
    </html>
  );
}

import "./campaign.css";
import "./brand.css";
import "./showcase.css";
