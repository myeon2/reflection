# 나의 수업 성찰 기록장

3단계 입력, 실시간 리포트 미리보기, 읽기 전용 공개 링크, 한 장짜리 긴 PDF 저장을 지원하는 Next.js 웹앱입니다.

## 1. 설치

```bash
npm install
cp .env.example .env.local
npm run dev
```

## 2. Supabase 설정

1. Supabase 프로젝트를 만듭니다.
2. SQL Editor에서 `supabase/schema.sql`을 실행합니다.
3. Storage에서 `report-assets` 버킷을 생성하고 Public 버킷으로 설정합니다.
4. `.env.local`에 프로젝트 URL과 service role key를 입력합니다.

> service role key는 절대로 브라우저 코드나 GitHub 공개 저장소에 올리지 마세요.

## 3. 배포

GitHub에 올린 뒤 Vercel에서 저장소를 연결합니다. Vercel 프로젝트의 Environment Variables에 `.env.example`의 값을 등록합니다.

## 주요 경로

- `/` 작성 화면
- `/report/[shareId]` 읽기 전용 공유 화면
- `/api/reports` 리포트 생성
- `/api/reports/[shareId]` 리포트 조회
- `/api/upload` 증거자료 업로드

## PDF 업로드 처리

증거자료 PDF는 1쪽짜리라고 가정합니다. 브라우저에서 첫 페이지를 고해상도 PNG로 렌더링한 뒤 미리보기와 최종 리포트에 사용합니다.
