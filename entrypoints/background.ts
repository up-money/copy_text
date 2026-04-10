export default defineBackground(() => {
  const createContextMenu = () => {
    try {
      browser.contextMenus.create({
        id: 'copy-selection',
        title: '复制选中文本',
        contexts: ['selection'],
      });
    } catch {}
  };

  if (browser.contextMenus) {
    browser.runtime.onInstalled.addListener(() => {
      createContextMenu();
    });
    createContextMenu();

    browser.contextMenus.onClicked.addListener(async (info, tab) => {
      if (info.menuItemId === 'copy-selection' && tab?.id != null) {
        try {
          await browser.tabs.sendMessage(tab.id, { type: 'COPY_SELECTION' });
        } catch {}
      }
    });
  }
});
