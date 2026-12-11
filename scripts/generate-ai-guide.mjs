import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const sources = ['guide.md', 'design-system.json', 'tokens.json', 'project-theme.json', 'library.json', 'character-images.md', 'og-images.md'];
const files = await Promise.all(sources.map(async name => ({ name, text: await readFile(`${root}docs/${name}`, 'utf8') })));
const revision = createHash('sha256').update(files.map(f => `${f.name}\n${f.text}`).join('\n')).digest('hex').slice(0,16);
const chunks = [`# GoodGang B2G · AI 통합 명세\n\n명세 버전: \`${revision}\`\n\n이 파일은 원본 명세에서 자동 생성됩니다. 직접 편집하지 마세요. 사이트 링크만 전달받았다면 이 파일의 마지막 END 표시까지 읽고, 작업 대상의 규칙을 확인한 뒤 구현하세요. 한 번에 읽기 제한이 있으면 섹션 단위로 이어 읽고 미확인 범위를 밝히세요.\n\n## 읽기와 적용 절차\n\n1. 전체 가이드와 구조화된 규칙을 읽고 confirmed / proposal / undecided를 구분합니다.\n2. 최신 사용자 지시 → 승인된 프로젝트 예외 → confirmed 규칙 순서로 적용합니다. proposal과 실제 미리보기 값을 확정값으로 승격하지 않습니다.\n3. 작업 대상의 Size·Layout·Variant·State·Width, 글꼴·행간·굵기·자간, 아이콘 프레임·획, 간격·반경·역할색·터치 영역을 확인합니다. 없는 값은 추측하지 않습니다.\n4. Hug·Fill·의도된 고정 치수를 구분합니다. 화면에서 측정된 너비를 공통 토큰으로 만들지 않습니다.\n5. 구현 전 아래 확인 양식을 채웁니다. 읽지 않았거나 구현 후 검수하지 않았다면 완료했다고 말하지 않습니다.\n\n### 구현 전 확인 양식\n\n- 읽은 명세 버전: ${revision}\n- 작업 대상 컴포넌트와 상태:\n- 적용할 규칙 키와 역할/컴포넌트 토큰:\n- 확정된 수치와 프로젝트 예외:\n- 충돌·미정·읽지 못한 범위:\n\n### 구현 후 보고\n\n원본값 → 적용값과 변경 이유, 실제 computed style·크기·정렬·잘림·상태별 렌더 검증 결과 및 미검증 범위를 보고합니다. 수치 하나만 맞추고 전체 디자인 시스템을 적용했다고 보고하지 않습니다.\n\n## 목차\n\n${sources.map((n,i)=>`${i+1}. ${n}`).join('\n')}\n\n원본 간 충돌은 이 파일이 자동으로 해결하지 않습니다. 해당 출처와 status를 확인하고 보고합니다. tokens.json은 현재 구현값이며 그 자체로 모든 값의 공통 확정을 뜻하지 않습니다. 프로젝트별 저장된 브라우저 편집값은 이 문서에 포함되지 않습니다.\n`];
for (const f of files) {
  chunks.push(`\n---\n\n## 원본: ${f.name}\n\n`);
  if (f.name === 'library.json') {
    const lib = JSON.parse(f.text);
    chunks.push('컴포넌트 색인: 각 상태와 관련 토큰을 모두 나열합니다. 원본 HTML과 화면 마크업은 크기가 크므로 이 통합본에는 중복 수록하지 않습니다. 해당 컴포넌트를 구현할 때 library.json 및 연결된 SVG/CSS를 추가 확인하세요.\n\n');
    for (const group of lib.groups) {
      chunks.push(`### ${group.name}\n`);
      for (const item of group.items) {
        chunks.push(`\n#### ${item.name} · ${item.id}\n\n- 상태: ${item.status}\n- 설명: ${item.note}\n- 상태 예시: ${item.states.map(s=>s.label).join(' / ')}\n- 토큰: ${item.tokens.map(t=>'`'+t+'`').join(', ')}\n- 화면: [${item.id}](https://gaeun-source.github.io/goodgang-b2g-design-system/#lib-${item.id})\n`);
      }
    }
    chunks.push(`\n화면 예시: ${(lib.screens || []).map(s=>s.name || s.label || s.id).join(' / ')}\n`);
  } else if (f.name.endsWith('.json')) {
    chunks.push('```json\n'+JSON.stringify(JSON.parse(f.text), null, 2)+'\n```\n');
  } else {
    chunks.push(f.text+'\n');
  }
}
chunks.push(`\n---\n\nEND OF GOODGANG AI GUIDE · ${revision}\n`);
await writeFile(`${root}docs/llms-full.md`, chunks.join(''));
await writeFile(`${root}docs/ai-guide-version.json`, JSON.stringify({version:revision, sources, guide:'llms-full.md'},null,2)+'\n');
console.log(`Generated llms-full.md (${revision})`);
