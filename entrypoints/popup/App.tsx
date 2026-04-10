import { useState } from 'react';
import { browser } from 'wxt/browser';
import './App.css';

function App() {
  const [status, setStatus] = useState<string>('');
  const [busy, setBusy] = useState(false);

  const handleCopy = async () => {
    if (busy) return;
    setBusy(true);
    setStatus('');
    try {
      const [tab] = await browser.tabs.query({
        active: true,
        currentWindow: true,
      });
      if (!tab?.id) {
        setStatus('未找到活动页面');
        return;
      }
      const res = await browser.tabs.sendMessage(tab.id, {
        type: 'COPY_SELECTION',
      });
      if (res?.ok) {
        setStatus('已复制到剪贴板');
      } else if (res?.reason === 'empty') {
        setStatus('没有选中文本');
      } else {
        setStatus('复制失败');
      }
    } catch {
      setStatus('复制失败或页面不支持');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card" style={{ minWidth: 220 }}>
      <h3 style={{ marginTop: 0, marginBottom: 12 }}>复制选中文本</h3>
      <div>
        <button onClick={handleCopy} disabled={busy} style={{ width: '100%' }}>
          {busy ? '复制中…' : '复制'}
        </button>
      </div>
      <p style={{ minHeight: 20, marginBottom: 0, color: '#666' }}>{status}</p>
    </div>
  );
}

export default App;
