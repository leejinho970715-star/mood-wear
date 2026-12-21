import "./style.css";
import Store from "./store";
const description =
  "오늘의 감정을 입다. 무드미터로 지금의 감정과 원하는 분위기에 어울리는 컬렉션과 스타일링을 찾아보세요.";
export const metadata = {
  verification: {
    google: "4gqcY8VKXoFV2Ivc0zIj8YERD2zuq1ypm4NwhUWCjb8",
  },
  metadataBase: new URL(
    process.env.SITE_URL || (process.env.GITHUB_PAGES === "true" ? "https://leejinho970715-star.github.io/mood-wear/" : "") ||
      "https://" +
        (process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000"),
  ),
  title: "MOODWEAR® — Wear Your Mood.",
  description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Store />
        {children}
      </body>
    </html>
  );
}

import "./campaign.css";
import "./brand.css";
import "./showcase.css";
