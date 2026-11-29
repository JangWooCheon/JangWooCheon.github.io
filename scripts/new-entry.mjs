// 새 연구 주제·프로젝트 상세 파일을 템플릿에서 만들어 줍니다.
//   npm run new -- research <id>   → src/content/research/<id>/index.md
//   npm run new -- project <id>    → src/content/projects/<id>/index.md
// id는 영문 소문자·숫자·하이픈만 (주소에 쓰임). 이미 있으면 덮어쓰지 않습니다.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [kind, id] = process.argv.slice(2);
const targets = { research: 'src/content/research', project: 'src/content/projects' };

if (!kind || !id || !(kind in targets)) {
  console.error('사용법: npm run new -- research <id>  또는  npm run new -- project <id>');
  process.exit(1);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
  console.error(`id는 영문 소문자·숫자·하이픈만 쓸 수 있습니다: ${id}`);
  process.exit(1);
}

const dir = join(root, targets[kind], id);
const file = join(dir, 'index.md');
if (existsSync(file)) {
  console.error(`이미 있습니다: ${file}`);
  process.exit(1);
}

if (kind === 'project') {
  const projects = readFileSync(join(root, 'src/data/projects.yaml'), 'utf8');
  if (!new RegExp(`^- id: ${id}\\s*$`, 'm').test(projects))
    console.warn(`주의: src/data/projects.yaml에 id: ${id} 항목이 없습니다. 먼저 과제(또는 자체 프로젝트)를 추가하세요.`);
}

mkdirSync(dir, { recursive: true });
writeFileSync(file, readFileSync(join(root, 'templates', `${kind}.md`), 'utf8'));
console.log(`만들었습니다: ${targets[kind]}/${id}/index.md (초안 — 미리 보기: npm run dev)`);
