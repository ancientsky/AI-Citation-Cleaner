// 1. 安裝時建立右鍵選單，標題根據瀏覽器語系自動載入
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "clean-copy",
    title: chrome.i18n.getMessage("menuTitle"), 
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "clean-copy") {
    
    // 事先抓好翻譯好的成功提示文字
    const successMsg = chrome.i18n.getMessage("toastSuccess");

    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      // 將 successMsg 作為參數傳遞進網頁環境
      args: [successMsg], 
      func: (localizedToastMsg) => {
        let sel = window.getSelection();
        if (!sel.rangeCount) return;

        let div = document.createElement('div');
        div.appendChild(sel.getRangeAt(0).cloneContents());

        let regexCite = new RegExp("\\[c" + "ite:\\s*\\d+\\]", "g");
        let regexBracket = new RegExp("\\[\\d+(,\\s*\\d+)*\\]", "g");
        let regexPlus = new RegExp("\\+\\d+", "g");
        let regexNewLinePlus = new RegExp("\\n\\s*\\+\\d+\\s*", "g");
        let regexPunctuation = new RegExp("\\s+([。，、！；])", "g");

        let html = div.innerHTML;
        html = html.replace(regexCite, '');
        html = html.replace(regexBracket, '');
        html = html.replace(regexPlus, ''); 

        let text = div.innerText || div.textContent;
        text = text.replace(regexCite, '');
        text = text.replace(regexBracket, '');
        text = text.replace(regexNewLinePlus, '\n');
        text = text.replace(regexPlus, '');
        text = text.replace(regexPunctuation, '$1');

        try {
            const htmlBlob = new Blob([html], { type: 'text/html' });
            const textBlob = new Blob([text], { type: 'text/plain' });
            
            const item = new ClipboardItem({
                'text/html': htmlBlob,
                'text/plain': textBlob
            });

            navigator.clipboard.write([item]).then(() => {
                let toast = document.createElement('div');
                toast.textContent = localizedToastMsg; // 使用傳進來的多語系文字
                toast.style.cssText = 'position:fixed; bottom:20px; left:20px; background:#4CAF50; color:white; padding:10px 20px; border-radius:8px; z-index:999999; font-family:sans-serif; box-shadow: 0 4px 6px rgba(0,0,0,0.1); transition: opacity 0.5s;';
                document.body.appendChild(toast);
                setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 500); }, 2000);
            }).catch(err => console.error('Copy failed:', err));
            
        } catch(e) {
            console.error('ClipboardItem error:', e);
        }
      }
    });
  }
});