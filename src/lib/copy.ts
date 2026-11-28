// "인용문 복사" 버튼 동작 (브라우저에서 실행)
export function setupCopyButtons() {
  document.querySelectorAll<HTMLButtonElement>('.copy-cite').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.cite ?? '';
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = '복사 완료!';
      } catch {
        btn.textContent = '복사 실패';
      }
      setTimeout(() => (btn.textContent = original), 1500);
    });
  });
}
