# MOODWEAR
https://leejinho970715-star.github.io/mood-wear/

main 브랜치에 푸시하면 GitHub Actions가 GITHUB_PAGES=true로 빌드하고 out 폴더를 GitHub Pages에 배포합니다.
Node 22.12 이상에서 npm ci 후 npm run dev 실행. http://localhost:3000 접속.
npm run build 후 npm start 로 프로덕션 실행. Vercel에서 프로젝트 루트를 Next.js로 가져오고 SITE_URL에 https 포함 실제 도메인을 넣어 배포합니다.
app/data.ts에서 상품과 추천, public에서 화보와 OG 이미지를 수정합니다. 결제와 재고는 데모이며 저장 데이터는 브라우저별로 관리됩니다.
