# 물증

고수온 사고 대응을 기록으로 증명하는 표준 기반 양식장 사고기록 React 프로토타입입니다.

## 실행

```bash
npm install
npm run dev -- --port 5173
```

브라우저에서 `http://127.0.0.1:5173/`을 엽니다.

## 환경변수

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_DEMO_MODE=true
```

`VITE_DEMO_MODE=true`에서는 백엔드 없이 `src/mocks`의 데이터로 모든 주요 화면과 클릭 흐름을 확인할 수 있습니다.

## 데모 흐름

1. `/`에서 `사고 대응 데모 시작`
2. `/dashboard`에서 현재 경보 확인 후 `대응하기`
3. `/incidents/INC-20260816-001`에서 `산소 공급 +20% 실행`
4. 실행 Dialog에서 `실행`
5. 2초 처리 후 `제어 실행 실패` 확인
6. 타임라인, 리포트, 표준 검증 화면으로 이동

## 주요 라우트

- `/dashboard`
- `/tanks`
- `/tanks/:tankId`
- `/incidents`
- `/incidents/:incidentId`
- `/reports`
- `/reports/:reportId`
- `/standards`
- `/standards/:incidentId`
- `/settings`

## 검증

```bash
npm run build
npm audit --audit-level=moderate
```

현재 구현은 React, Vite, TypeScript, React Router, Tailwind CSS, shadcn/ui 스타일 컴포넌트, Lucide React, Motion for React, Recharts, TanStack Query를 사용합니다.
