// CatPaws 產品頁的語系切換，首頁與隱私權頁共用：頁面原文的繁體中文就是鍵，選英文時整段換成對照的英文。
(function () {
  // 鍵是去掉頭尾空白後的原文；隱私權政策那一頁的對照另外由 privacy-en.js 給
  var english = {
    'CatPaws 陪你打字的桌面貓 · CatzSoftware': 'CatPaws, a desktop cat that types along · CatzSoftware',
    'CatPaws 隱私權政策 · CatzSoftware': 'CatPaws Privacy Policy · CatzSoftware',
    'CatPaws：一隻坐在桌面上的貓。你按哪個鍵，牠就按自己鍵盤上的同一顆。': 'CatPaws is a cat that sits on your desktop. Whatever key you press, it taps the same one on its own keyboard.',
    'CatPaws 不連網，不需要帳號，也不收集任何資料。': 'CatPaws never connects to the network, needs no account, and collects no data.',
    'CatPaws 首頁': 'CatPaws home',
    '頁首連結': 'Header links',
    '語言': 'Language',
    '首頁': 'Home',
    '隱私權政策': 'Privacy Policy',
    '支援': 'Support',
    '你打字，牠也打字': 'It types what you type',
    '一隻坐在桌面上的貓，面前有一把小鍵盤。你在任何程式裡按哪個鍵，牠就伸手去按牠鍵盤上的同一顆。': 'A cat sits on your desktop behind a tiny keyboard. Whatever key you press in any app, it reaches out and taps the same key on its own.',
    '即將推出': 'Coming soon',
    '正版只在這兩個商店': 'The real CatPaws is only on these two stores',
    'CatPaws 還沒開賣，目前沒有任何下載檔。其他網站上的同名程式都不是我們做的，請不要下載。': 'CatPaws is not on sale yet and has no download anywhere. Any app using its name on another site is not ours, so please do not download it.',
    '跟著你打字的貓': 'A cat typing along with you',
    '在這裡打字': 'Type here',
    '試打區': 'Try typing',
    '貓種': 'Breed',
    '音效': 'Sound',
    '關': 'Off',
    '小': 'Low',
    '中': 'Medium',
    '大': 'High',
    'CatPaws 的名稱、程式、美術、動畫與音效，未經書面同意不得複製、轉售或散布。': 'The CatPaws name, code, art, animation and sounds may not be copied, resold or redistributed without written permission.',
    '第三方授權': 'Third-party licenses',
    '灰色虎斑貓在小鍵盤上打字': 'A grey tabby typing on a tiny keyboard',
    '貓會做的事': 'What the cat does',
    '炸毛的貓': 'A cat with its fur puffed up',
    '越快，越炸毛': 'Type faster, get fluffier',
    '打得越快毛炸得越開。複製、貼上、復原這些快捷鍵也各有演出。': 'The faster you type, the more its fur puffs up. Copy, paste and undo each get their own little act too.',
    '背著鍵盤奔跑的貓': 'A cat running with a keyboard on its back',
    '你在哪裡打字，牠就跑去哪裡': 'It runs to wherever you type',
    '打開傲嬌性格，滑鼠一靠近牠就跑開；關掉就能抓起來放到別處。': 'Turn on tsundere mode and it darts away from the pointer. Turn it off to pick the cat up and put it anywhere.',
    '躺在鍵盤上睡著的貓': 'A cat asleep on its keyboard',
    '停手，牠就睡著': 'Stop typing and it naps',
    '睡久了整顆頭躺到鍵盤上。再按一個鍵，牠就醒來繼續陪你。': 'After a while its whole head rests on the keyboard. Press any key and it wakes up to keep you company.',
    '十二種貓，花色自己配': 'Twelve breeds, mixed your way',
    '毛色、手腳色、斑紋、耳朵、眼睛都能分開挑，有大小兩種尺寸。': 'Pick fur, paws, markings, ears and eyes separately, in two sizes.',
    '布偶貓': 'A ragdoll cat',
    '灰藍色的英國短毛貓': 'A blue-grey British Shorthair',
    '三花貓': 'A calico cat',
    '使用上的問題或建議，請寄到 <a href="mailto:catz.software@gmail.com">catz.software@gmail.com</a>。': 'Questions or suggestions? Write to <a href="mailto:catz.software@gmail.com">catz.software@gmail.com</a>.',
    '貓不跟著我打字（Mac）': 'The cat does not follow my typing (Mac)',
    '到「系統設定」的「隱私權與安全性」，在「輸入監控」裡打開 CatPaws，再重新打開程式。': 'In System Settings, open Privacy & Security, turn on CatPaws under Input Monitoring, then reopen the app.',
    '打密碼時貓不動（Mac）': 'The cat stops while I type a password (Mac)',
    '這是正常的。在密碼欄打字時，macOS 不會把按鍵交給牠。': 'That is expected. macOS does not hand key presses to it while you type in a password field.',
    '沒有聲音': 'There is no sound',
    '音效原本是關的。點貓頭圖示打開設定，在「音效」選小、中或大。': 'Sound is off at first. Click the cat-head icon to open settings, then set Sound to Low, Medium or High.'
  };
  Object.assign(english, window.pageEnglish);
  var STORE = 'catpaws-site-language';

  // 訪客選過就用選的；沒選過時，瀏覽器語言是中文就顯示繁體中文，其餘顯示英文
  function pickLocale() {
    var saved = null;
    try { saved = localStorage.getItem(STORE); } catch (error) {}
    if (saved === 'zh-Hant' || saved === 'en') return saved;
    return /^zh\b/i.test(navigator.language || '') ? 'zh-Hant' : 'en';
  }

  function lookup(key) {
    return Object.prototype.hasOwnProperty.call(english, key) ? english[key] : null;
  }

  function translatePage() {
    document.documentElement.lang = 'en';
    document.title = lookup(document.title.trim()) || document.title;
    document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
      element.innerHTML = lookup(element.innerHTML.trim()) || element.innerHTML;
    });
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) {
      if (!walker.currentNode.parentElement.closest('.lang, [data-i18n-html], script')) nodes.push(walker.currentNode);
    }
    nodes.forEach(function (node) {
      node.nodeValue = lookup(node.nodeValue.trim()) || node.nodeValue;
    });
    document.querySelectorAll('[aria-label], [alt], [placeholder], meta[name="description"]').forEach(function (element) {
      ['aria-label', 'alt', 'placeholder', 'content'].forEach(function (name) {
        var found = element.hasAttribute(name) && lookup(element.getAttribute(name).trim());
        if (found) element.setAttribute(name, found);
      });
    });
  }

  var locale = pickLocale();
  if (locale === 'en') translatePage();
  document.querySelectorAll('.lang button').forEach(function (button) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === locale));
    button.addEventListener('click', function () {
      if (button.dataset.lang === locale) return;
      try { localStorage.setItem(STORE, button.dataset.lang); } catch (error) {}
      location.reload();
    });
  });
})();
