const MENU_ID = "translate-to-indonesian";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: "Translate to Indonesian",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId !== MENU_ID || !info.selectionText) {
    return;
  }

  const encodedText = encodeURIComponent(info.selectionText);
  const translateUrl = `https://translate.google.com/?sl=auto&tl=id&text=${encodedText}&op=translate`;

  chrome.windows.create({
    url: translateUrl,
    type: "popup"
  });
});
