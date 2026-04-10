export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    const getSelectedText = () => {
      const ae = document.activeElement as HTMLElement | null;
      if (ae && (ae.tagName === 'TEXTAREA' || ae.tagName === 'INPUT')) {
        const el = ae as HTMLInputElement | HTMLTextAreaElement;
        const start = el.selectionStart ?? 0;
        const end = el.selectionEnd ?? el.value.length;
        return el.value.slice(start, end).trim();
      }
      return (window.getSelection()?.toString() ?? '').trim();
    };

    const showToast = (text: string) => {
      const toast = document.createElement('div');
      toast.textContent = text;
      toast.style.position = 'fixed';
      toast.style.zIndex = '2147483647';
      toast.style.left = '50%';
      toast.style.top = '20px';
      toast.style.transform = 'translateX(-50%)';
      toast.style.background = 'rgba(0,0,0,0.75)';
      toast.style.color = '#fff';
      toast.style.padding = '8px 12px';
      toast.style.borderRadius = '8px';
      toast.style.fontSize = '14px';
      toast.style.lineHeight = '1';
      toast.style.userSelect = 'none';
      document.documentElement.appendChild(toast);
      setTimeout(() => toast.remove(), 1200);
    };

    const copySelection = async () => {
      const text = getSelectedText();
      if (!text) {
        return { ok: false, reason: 'empty' };
      }
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        showToast('已复制到剪贴板');
        return { ok: true, text };
      } catch (e) {
        return { ok: false, reason: 'clipboard-error' };
      }
    };

    browser.runtime.onMessage.addListener((msg) => {
      if (msg?.type === 'COPY_SELECTION') {
        return copySelection();
      }
    });
  },
});
