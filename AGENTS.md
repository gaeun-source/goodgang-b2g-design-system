# GoodGang B2G design system

UI를 생성·수정·검토하기 전에 docs/llms-full.md를 마지막 END 표시까지 읽고 명세 버전과 대상 컴포넌트의 규칙·토큰·상태를 확인한다. 통합본은 생성 파일이며 원본 문서를 우선 편집한다.

최신 사용자 지시 → 승인된 프로젝트 예외 → confirmed 규칙을 따른다. proposal·미정·미리보기 값은 임의 확정하지 않는다. Hug·Fill·고정 치수를 구분한다.

원본 변경 뒤 node scripts/generate-ai-guide.mjs를 실행한다. GitHub Pages 배포도 동일한 생성기로 통합본을 갱신한다. 구현 후 실제 화면에서 검수하고 미확인 범위를 밝힌다.
