// 產品頁的試打區：按鍵交給 cat.wasm 裡的貓，再把牠畫的圖貼到畫布。載不到時留著原本的靜態圖。
(async function () {
  var area = document.getElementById('try');
  var canvas = area.querySelector('canvas');
  var input = area.querySelector('textarea');
  var context = canvas.getContext('2d');
  // 畫布的寬是貓原本大小（168）的幾倍
  var SCALE = canvas.width / 168;
  // 特殊鍵的代號，順序同程式裡的 PetKey
  var SPECIAL = { Escape: 0x110000, CapsLock: 0x110001, Shift: 0x110002, Control: 0x110003, Alt: 0x110004, Meta: 0x110005 };
  var CONTROL = { Enter: 13, NumpadEnter: 13, Tab: 9, Backspace: 8, Space: 32 };
  var SYMBOL = {
    Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';',
    Quote: "'", Comma: ',', Period: '.', Slash: '/', Backquote: '`'
  };
  var MODIFIERS = ['shiftKey', 'ctrlKey', 'altKey', 'metaKey'];

  var cat;
  try {
    var response = await fetch('./cat.wasm');
    if (!response.ok) return;
    cat = (await WebAssembly.instantiate(await response.arrayBuffer(), {})).instance.exports;
  } catch (error) {
    return;
  }

  // 記憶體變大時舊的檢視會失效，所以每次都重新取
  function taken(length) { return new Uint8Array(cat.memory.buffer, cat.cat_out(), length); }

  function heldOf(event) {
    return MODIFIERS.reduce(function (bits, name, i) { return bits | (event[name] ? 1 << i : 0); }, 0);
  }

  // 這顆鍵的代號。輸入法開著時 key 不是字元，改看按的是鍵盤上哪一顆；都認不出來回傳 null
  function codeOf(event) {
    if (event.key in SPECIAL) return SPECIAL[event.key];
    if (event.code in CONTROL) return CONTROL[event.code];
    if (event.key.length === 1 && event.key.charCodeAt(0) < 127) return event.key.charCodeAt(0);
    var plain = /^(?:Key|Digit|Numpad)([A-Z0-9])$/.exec(event.code);
    if (plain) return plain[1].toLowerCase().charCodeAt(0);
    if (event.code in SYMBOL) return SYMBOL[event.code].charCodeAt(0);
    return event.code ? 0 : null;
  }

  var sound = { level: 0, context: null, buffers: {} };
  async function play(code) {
    if (!sound.level) return;
    var name = sound.level + '-' + code;
    sound.buffers[name] = sound.buffers[name] || sound.context.decodeAudioData(taken(cat.cat_wav(code, sound.level)).slice().buffer);
    var source = sound.context.createBufferSource();
    source.buffer = await sound.buffers[name];
    source.connect(sound.context.destination);
    source.start();
  }

  var timer = 0;
  var visible = true;
  function draw() {
    clearTimeout(timer);
    if (!visible || document.hidden) return;
    var now = performance.now();
    var width = cat.cat_render(now, SCALE);
    if (width) {
      var pixels = new Uint8ClampedArray(taken(width * canvas.height * 4));
      context.putImageData(new ImageData(pixels, width, canvas.height), 0, 0);
    }
    for (var cue = cat.cat_cue(); cue >= 0; cue = cat.cat_cue()) play(cue);
    timer = setTimeout(function () { requestAnimationFrame(draw); }, Math.max(0, cat.cat_interval(now) - 8));
  }

  function press(code, held) {
    cat.cat_key(code, held, performance.now());
    draw();
  }

  // 手機的螢幕鍵盤不說按了哪顆鍵，改從輸入的內容認；實體鍵盤已經認出來的那一次不重算
  var handled = false;
  window.addEventListener('keydown', function (event) {
    var code = codeOf(event);
    handled = code !== null;
    if (handled) press(code, heldOf(event));
  });
  window.addEventListener('keyup', function (event) {
    cat.cat_held(heldOf(event), performance.now());
    handled = false;
  });
  window.addEventListener('blur', function () { cat.cat_held(0, performance.now()); });
  input.addEventListener('input', function (event) {
    if (handled) return;
    if (event.inputType === 'deleteContentBackward') press(CONTROL.Backspace, 0);
    else if (event.inputType === 'insertLineBreak') press(CONTROL.Enter, 0);
    else if (event.data) {
      var last = event.data.charCodeAt(event.data.length - 1);
      press(last < 127 ? last : 0, 0);
    }
  });
  window.addEventListener('pointermove', function (event) {
    var box = canvas.getBoundingClientRect();
    cat.cat_look((event.clientX - box.left - box.width / 2) / 400, (event.clientY - box.top - box.height / 2) / 400);
  });

  // 一排按鈕選一個：按下的亮起來，交給 pick 第幾個
  function choose(row, pick) {
    var buttons = Array.from(row.querySelectorAll('button'));
    buttons.forEach(function (button, i) {
      button.addEventListener('click', function () {
        buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
        pick(i);
        draw();
      });
    });
  }

  var FIRST = 1; // 和靜態圖同一種貓
  var breeds = area.querySelector('[data-chips="breed"]');
  var english = document.documentElement.lang === 'en' ? 1 : 0;
  for (var i = 0, length; (length = cat.cat_breed_name(i, english)); i++) {
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = new TextDecoder().decode(taken(length).slice());
    button.setAttribute('aria-pressed', String(i === FIRST));
    breeds.append(button);
  }
  cat.cat_breed(FIRST);
  choose(breeds, cat.cat_breed);
  choose(area.querySelector('[data-chips="sound"]'), function (level) {
    sound.level = level;
    sound.context = sound.context || new AudioContext();
    if (level) sound.context.resume();
  });

  area.querySelector('img').hidden = true;
  canvas.hidden = false;
  area.querySelector('.controls').hidden = false;
  new IntersectionObserver(function (entries) {
    visible = entries[0].isIntersecting;
    draw();
  }).observe(canvas);
  document.addEventListener('visibilitychange', draw);
  draw();
})();
