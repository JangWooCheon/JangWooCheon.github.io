// 화면 표시용 서식 도우미
import type { Publication } from './data';

export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** YAML 글 안의 간단한 서식: **굵게**, [글자](주소) */
export function inline(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

/** 저자 목록에서 본인 이름 강조 (긴 표기부터 맞춰서 "Cheon, J. W."가 "Cheon, J."보다 먼저 잡힘) */
export function highlightAuthors(authors: string, names: string[]): string {
  const safe = escapeHtml(authors);
  if (!names.length) return safe;
  const pattern = [...names]
    .sort((a, b) => b.length - a.length)
    .map((n) => escapeHtml(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  return safe.replace(new RegExp(pattern, 'g'), '<strong class="me">$&</strong>');
}

/** 인용문 (일반 텍스트) — 복사용 */
export function citationText(p: Publication): string {
  let s = `${p.authors}${p.authors.endsWith('.') ? '' : '.'} (${p.year}). ${p.title}.`;
  if (p.venue) s += ` ${p.venue}` + (p.volume ? `, ${p.volume}` : '') + (p.pages ? `, ${p.pages}` : '') + '.';
  return s;
}

/** "2024.03.01" → "2024.03" */
export const toMonth = (s: string) => s.split('.').slice(0, 2).join('.');

export const period = (start: string, end: string, monthOnly = false) =>
  monthOnly ? `${toMonth(start)} – ${toMonth(end)}` : `${start} – ${end}`;
