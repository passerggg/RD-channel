/* Editor panel for the local Rhodes Island Communication Channel page.
   Everything it writes goes to the same local store the page reads from
   (localStorage, seeded by data/dataset.js), so no backend is needed. */
(function () {
  "use strict";
  var api = window.__RD_CHANNEL_API__;
  if (!api) return;

  var STYLE_ID = "rd-editor-style";
  var CSS = [
    "#rd-ed-root{position:fixed;right:16px;bottom:16px;z-index:2147483000;font-family:SourceCodePro-Medium,SourceHanSansCN-Medium,monospace;font-size:13px;color:#1b1b1b}",
    "#rd-ed-toggle{background:#23c7c9;color:#fff;border:0;border-radius:999px;padding:10px 18px;cursor:pointer;font:inherit;box-shadow:0 6px 18px rgba(0,0,0,.25)}",
    "#rd-ed-toggle:hover{background:#1bb3b5}",
    "#rd-ed-panel{position:absolute;right:0;bottom:52px;width:min(520px,92vw);max-height:min(76vh,720px);background:#fff;border-radius:14px;box-shadow:0 18px 48px rgba(0,0,0,.32);display:flex;flex-direction:column;overflow:hidden}",
    "#rd-ed-head{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #ececec;background:#f7fbfb}",
    "#rd-ed-head b{font-size:14px}",
    "#rd-ed-tabs{display:flex;gap:4px;padding:8px 12px 0;border-bottom:1px solid #ececec}",
    "#rd-ed-tabs button{border:0;background:none;padding:8px 10px;cursor:pointer;font:inherit;color:#666;border-bottom:2px solid transparent}",
    "#rd-ed-tabs button.on{color:#111;border-bottom-color:#23c7c9}",
    "#rd-ed-body{padding:12px 14px;overflow:auto;flex:1}",
    "#rd-ed-foot{padding:10px 14px;border-top:1px solid #ececec;display:flex;gap:8px;flex-wrap:wrap;background:#fafafa}",
    ".rd-btn{border:1px solid #d8d8d8;background:#fff;border-radius:8px;padding:6px 12px;cursor:pointer;font:inherit}",
    ".rd-btn:disabled{opacity:.55;cursor:default}",
    ".rd-btn.primary{background:#23c7c9;border-color:#23c7c9;color:#fff}",
    ".rd-btn.danger{color:#c0392b;border-color:#f0c9c4}",
    ".rd-row{display:flex;gap:8px;align-items:center;margin-bottom:8px}",
    ".rd-row label{width:84px;flex:none;color:#555}",
    ".rd-row input[type=text],.rd-row select,.rd-row textarea{flex:1;border:1px solid #dcdcdc;border-radius:8px;padding:7px 9px;font:inherit;background:#fff}",
    ".rd-row textarea{min-height:86px;resize:vertical}",
    ".rd-item{border:1px solid #ececec;border-radius:10px;padding:9px 10px;margin-bottom:8px;display:flex;gap:10px;align-items:center}",
    ".rd-item img{width:44px;height:44px;object-fit:cover;border-radius:6px;background:#eee;flex:none}",
    ".rd-item .ph{width:44px;height:44px;border-radius:6px;background:#eee;flex:none}",
    ".rd-item .meta{flex:1;min-width:0}",
    ".rd-item .t{font-size:12px;color:#888}",
    ".rd-item .c{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".rd-item .ops{display:flex;gap:4px;flex:none}",
    ".rd-item .ops button{border:1px solid #e2e2e2;background:#fff;border-radius:6px;padding:3px 7px;cursor:pointer;font:inherit;font-size:12px}",
    ".rd-hint{color:#888;font-size:12px;margin:6px 0 10px}",
    ".rd-imgs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}",
    ".rd-imgs .cell{position:relative;width:76px;height:76px;border:1px solid #e4e4e4;border-radius:8px;overflow:hidden;background:#f4f4f4}",
    ".rd-imgs .cell img{width:100%;height:100%;object-fit:cover}",
    ".rd-imgs .cell button{position:absolute;right:2px;top:2px;border:0;background:rgba(0,0,0,.6);color:#fff;border-radius:50%;width:20px;height:20px;cursor:pointer;line-height:1}",
    "#rd-ed-mask{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483001;display:none;align-items:center;justify-content:center}",
    "#rd-ed-mask.open{display:flex}",
    "#rd-ed-form{background:#fff;border-radius:14px;width:min(660px,96vw);max-height:88vh;display:flex;flex-direction:column;overflow:hidden}",
    "#rd-ed-form .hd{padding:12px 14px;border-bottom:1px solid #ececec;font-weight:700}",
    "#rd-ed-form .bd{padding:14px;overflow:auto}",
    "#rd-ed-form .ft{padding:10px 14px;border-top:1px solid #ececec;display:flex;gap:8px;justify-content:flex-end}",
    ".rd-sec{font-size:12px;color:#23c7c9;margin:14px 0 6px;border-top:1px dashed #e6e6e6;padding-top:10px}",
    ".rd-toast{position:fixed;left:50%;top:24px;transform:translateX(-50%);background:#1b1b1b;color:#fff;padding:9px 16px;border-radius:999px;z-index:2147483002;font-size:13px;opacity:0;transition:opacity .25s}",
    ".rd-toast.show{opacity:1}",
    "#rd-ed-fabs{display:flex;gap:10px;align-items:center;justify-content:flex-end}",
    ".rd-fade{transition:opacity .6s ease,transform .6s ease,visibility 0s}",
    ".rd-fade.rd-hide{opacity:0;transform:translateY(12px);pointer-events:none;visibility:hidden;transition:opacity .6s ease,transform .6s ease,visibility 0s linear .6s}",
    "#rd-music-toggle{width:40px;height:40px;flex:none;border-radius:999px;border:0;background:#23c7c9;color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 6px 18px rgba(0,0,0,.25)}",
    "#rd-music-toggle:hover{background:#1bb3b5}",
    "#rd-music-toggle .rd-slash{opacity:0}",
    "#rd-music-toggle.off{background:#fff;color:#9a9a9a;border:1px solid #dcdcdc}",
    "#rd-music-toggle.off .rd-wave{opacity:0}",
    "#rd-music-toggle.off .rd-slash{opacity:1}",
    "#rd-dc-mask{position:fixed;inset:0;background:rgba(10,16,20,.72);z-index:2147483005;display:flex;align-items:center;justify-content:center;padding:16px}",
    "#rd-dc-card{background:#fff;border-radius:14px;width:min(560px,94vw);max-height:88vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,.42)}",
    "#rd-dc-title{padding:14px 16px;font-weight:700;font-size:15px;border-bottom:1px solid #ececec;background:#f7fbfb}",
    "#rd-dc-body{padding:14px 16px;overflow:auto;line-height:1.8;font-size:13px;color:#333}",
    "#rd-dc-body p{margin:0 0 10px}",
    "#rd-dc-body a{color:#23c7c9;word-break:break-all}",
    "#rd-dc-foot{padding:12px 16px;border-top:1px solid #ececec;display:flex;justify-content:flex-end;background:#fafafa}",
    /* ---------- 正文编辑器：快捷表情 / 色彩标签 + 实时预览 ---------- */
    ".rd-markup{border:1px solid #e0e0e0;border-radius:10px;overflow:hidden;background:#fff}",
    ".rd-pane{display:flex;flex-direction:column;min-width:0}",
    ".rd-pane-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;background:#eff9f9;border-bottom:1px solid #e2eded;color:#237c7d;font-size:11px}",
    ".rd-pane-head b{font-size:11px;font-weight:700;letter-spacing:.03em}",
    ".rd-pane-hint{color:#8fa0a0;font-size:10px;text-align:right}",
    ".rd-tool{padding:6px 9px 7px;border-bottom:1px dashed #e9e9e9}",
    ".rd-tool-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;color:#6f7f7f;font-size:11px;margin-bottom:5px}",
    ".rd-emoji-grid{display:flex;flex-wrap:wrap;gap:2px;max-height:104px;overflow:auto;margin:0 -4px}",
    ".rd-emoji{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:0;background:none;border-radius:8px;padding:0;cursor:pointer;font:inherit;line-height:1}",
    ".rd-emoji:hover,.rd-emoji:focus-visible{background:#e9f8f8;outline:0}",
    ".rd-emoji img{width:22px;height:22px;object-fit:contain;pointer-events:none}",
    ".rd-style-row{display:flex;flex-wrap:wrap;gap:6px}",
    ".rd-style-btn{border:0;background:#f3f7f7;color:#4a5b5b;border-radius:999px;padding:4px 11px;font:inherit;font-size:12px;line-height:1.4;cursor:pointer}",
    ".rd-style-btn:hover,.rd-style-btn:focus-visible{background:#e2f6f6;color:#177f80;outline:0}",
    ".rd-palette{display:flex;flex-wrap:wrap;gap:5px}",
    ".rd-swatch{width:20px;height:20px;border-radius:6px;border:1px solid rgba(0,0,0,.16);padding:0;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(255,255,255,.32)}",
    ".rd-swatch:hover,.rd-swatch:focus-visible{transform:scale(1.14);outline:0}",
    ".rd-color-row{display:flex;align-items:center;gap:6px;margin-top:7px;flex-wrap:wrap}",
    ".rd-color-row label{color:#6f7f7f;font-size:11px}",
    ".rd-color-row input[type=color]{width:30px;height:24px;padding:0;border:1px solid #dcdcdc;border-radius:6px;background:#fff;cursor:pointer}",
    ".rd-color-row input[type=text]{width:96px;border:1px solid #dcdcdc;border-radius:6px;padding:4px 6px;font:inherit;font-size:12px}",
    ".rd-color-row .rd-btn{padding:4px 10px;font-size:12px}",
    ".rd-markup textarea.rd-content{display:block;width:100%;box-sizing:border-box;border:0;padding:9px 10px;min-height:104px;max-height:38vh;resize:vertical;background:#fff;font:inherit;line-height:1.55;color:#1b1b1b}",
    ".rd-markup textarea.rd-content:focus{outline:0;background:#fffffd;box-shadow:inset 0 0 0 2px rgba(35,199,201,.18)}",
    ".rd-pane-preview{background:#fbfcfc}",
    ".rd-pane-preview .rd-pane-head{background:#f2f2f2;border-bottom-color:#e8e8e8;color:#555}",
    ".rd-preview{padding:9px 10px;min-height:76px;max-height:240px;overflow:auto}",
    ".rd-preview-empty{color:#a8b4b4;font-size:12px;font-style:italic}",
    ".rd-preview-text{font-family:SourceCodePro-Medium,SourceHanSansCN-Medium,sans-serif;color:#161616;font-size:15px;line-height:1.6}",
    /* ---------- 文字贴封面：紧凑设置 + 真实渲染预览 ---------- */
    ".rd-cover{display:flex;flex-direction:column;gap:9px}",
    ".rd-cover-label{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;color:#6f7f7f;font-size:11px;margin-bottom:5px}",
    ".rd-cover-title{display:block;width:100%;box-sizing:border-box;border:1px solid #dcdcdc;border-radius:8px;padding:6px 9px;min-height:50px;max-height:82px;resize:vertical;font:inherit;line-height:1.45;background:#fff;color:#1b1b1b}",
    ".rd-cover-title:focus{outline:0;background:#fffffd;box-shadow:inset 0 0 0 2px rgba(35,199,201,.18)}",
    ".rd-cover-bgs{display:flex;align-items:center;gap:6px;overflow-x:auto;padding:2px 2px 4px;scrollbar-width:thin}",
    ".rd-cover-thumb{position:relative;flex:none;width:64px;height:46px;border:2px solid #e2e2e2;border-radius:9px;background:#f2f4f4;padding:0;overflow:hidden;cursor:pointer;display:flex;align-items:center;justify-content:center;font:inherit;color:#6f7f7f}",
    ".rd-cover-thumb img{width:100%;height:100%;object-fit:cover;display:block}",
    ".rd-cover-thumb:hover{border-color:#9ee6e7}",
    ".rd-cover-thumb.on{border-color:#23c7c9;box-shadow:0 0 0 2px rgba(35,199,201,.22)}",
    ".rd-cover-thumb.rd-cover-none{flex-direction:column;font-size:10px;line-height:1.2;color:#8a9797;background:#f6f8f8}",
    ".rd-cover-thumb.rd-cover-upload{flex-direction:column;gap:0;color:#177f80;background:#eefafa;border-style:dashed;font-size:10px;line-height:1.2}",
    ".rd-cover-thumb.rd-cover-upload b{font-size:18px;font-weight:400;line-height:17px}",
    ".rd-cover-link{display:flex;align-items:center;gap:6px;margin-top:5px}",
    ".rd-cover-link label{flex:none;color:#8a9797;font-size:11px}",
    ".rd-cover-link input{flex:1;min-width:0;border:1px solid #e0e0e0;border-radius:7px;padding:5px 8px;font:inherit;font-size:12px;background:#fff;color:#1b1b1b}",
    ".rd-cover-link input:focus{outline:0;border-color:#9ee6e7}",
    ".rd-cover-label-right{display:flex;align-items:center;justify-content:flex-end;gap:7px;min-width:0;flex-wrap:wrap}",
    ".rd-link-toggle{border:0;background:none;color:#177f80;font:inherit;font-size:11px;line-height:1;cursor:pointer;padding:0;text-decoration:underline;flex:none}",
    ".rd-link-toggle:hover{color:#0c9a9c}",
    ".rd-cover-cols{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    ".rd-cover-cols>div{min-width:0}",
    ".rd-cover .rd-palette{gap:4px}",
    ".rd-cover .rd-swatch{width:18px;height:18px;border-radius:5px}",
    ".rd-cover .rd-swatch.on{box-shadow:0 0 0 2px #fff,0 0 0 4px #23c7c9;transform:scale(1.06)}",
    ".rd-cover .rd-color-row{margin-top:5px;gap:5px}",
    ".rd-cover .rd-color-row input[type=color]{width:26px;height:22px}",
    ".rd-cover .rd-color-row input[type=text]{width:82px;padding:3px 5px;font-size:11px}",
    ".rd-cover-size{display:flex;align-items:center;gap:6px;color:#6f7f7f;font-size:11px}",
    ".rd-cover-size label{flex:none}",
    ".rd-cover-size input[type=number]{width:76px;border:1px solid #dcdcdc;border-radius:7px;padding:5px 7px;font:inherit;font-size:12px;background:#fff;color:#1b1b1b}",
    ".rd-cover-size input[type=number]:focus{outline:0;border-color:#9ee6e7}",
    ".rd-cover-preview{border:1px solid #e3eaea;border-radius:11px;background:#f4f7f7;padding:9px;margin-top:2px}",
    ".rd-cover-preview .rd-cover-label{margin-bottom:7px}",
    ".rd-cover-stage{width:min(100%,360px);margin:0 auto;border-radius:8px;overflow:hidden;box-shadow:0 4px 14px rgba(23,70,70,.12)}",
    ".rd-cover-stage svg{display:block;width:100%;height:auto;border-radius:8px}",
    ".rd-cover-stage .W6RWE0{width:176px}",
    ".rd-cover-stage .nHGeUO{max-width:420px}"
  ].join("");

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "style") e.style.cssText = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) {
      if (c === null || c === undefined) return;
      e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return e;
  }

  function toast(msg) {
    var t = document.getElementById("rd-toast");
    if (!t) { t = el("div", { id: "rd-toast", "class": "rd-toast" }); document.body.appendChild(t); }
    t.textContent = msg;
    t.className = "rd-toast show";
    setTimeout(function () { t.className = "rd-toast"; }, 1800);
  }

  function newId() {
    var s = "";
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-";
    for (var i = 0; i < 20; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  }

  function readImage(file) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onerror = function () { reject(new Error("read failed")); };
      fr.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error("decode failed")); };
        img.onload = function () {
          var maxSide = 1600;
          var w = img.naturalWidth, h = img.naturalHeight;
          if (w > maxSide || h > maxSide) {
            var k = maxSide / Math.max(w, h);
            w = Math.round(w * k); h = Math.round(h * k);
          }
          var c = document.createElement("canvas");
          c.width = w; c.height = h;
          c.getContext("2d").drawImage(img, 0, 0, w, h);
          var type = /png/i.test(file.type) && file.size < 400 * 1024 ? "image/png" : "image/jpeg";
          resolve({ url: c.toDataURL(type, 0.88), width: w, height: h });
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  function pickFile(accept) {
    return new Promise(function (resolve) {
      var inp = el("input", { type: "file", accept: accept || "image/*" });
      inp.style.display = "none";
      document.body.appendChild(inp);
      inp.addEventListener("change", function () {
        var f = inp.files && inp.files[0];
        document.body.removeChild(inp);
        resolve(f || null);
      });
      inp.click();
    });
  }

  /* plain .json files are still accepted, so old exports keep working */
  function importJsonFile(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var d = JSON.parse(fr.result);
        api.setStore({
          profile: api.store().profile || { nickname: "罗德岛干员", uid: "local-uid" },
          categories: d.categories || [],
          emojis: d.emojis || {},
          posts: d.posts || []
        });
        persist("已导入");
      } catch (e) { toast("导入失败：不是合法的 JSON"); }
    };
    fr.readAsText(file);
  }

  var state = { tab: "posts", open: false };

  /* The editor card and the floating buttons share one motion (the .rd-fade
     rule): fade out while sliding 12px down, then turn invisible. */
  function setPanelOpen(open) {
    state.open = !!open;
    var panel = document.getElementById("rd-ed-panel");
    if (panel) panel.classList.toggle("rd-hide", !state.open);
    if (state.open) render();
  }

  function btn(text, fn, cls) {
    return el("button", { "class": "rd-btn" + (cls ? " " + cls : ""), onclick: fn }, [text]);
  }

  function row(label, input, extra) {
    return el("div", { "class": "rd-row" }, [el("label", null, [label]), input].concat(extra ? [extra] : []));
  }

  /* ================= 正文标记语法 =================
     A post body is not plain text: the official frontend renders a tiny markup
     language (sh()/sK() inside assets/index.js):

       :LlGU:                 专用表情，emojis["LlGU"] 取图
       [c=#5e5e5e]…[/c]       颜色标签
       **粗体** / ~~删除线~~  粗体、删除线
       [center]…[/center]     居中（整行）

     The tokenizer below is a verbatim port of the official one (same regexes,
     same nesting rules, same 16 level depth guard), and the preview is built
     with the official class names - Dc0e4t / OXw_AK / smLQQW / xnvnei / spkUWN /
     rLQJAK / xoAs7E - so the site stylesheet renders it exactly like a real post. */

  var EMOJI_RE = /^:([a-zA-Z0-9_-]{2,32}):/;
  var COLOR_RE = /^\[c=(#[0-9a-fA-F]{3,6})\]([\s\S]*?)\[\/c\]/;
  var BOLD_RE = /^\*\*([\s\S]*?)\*\*/;
  var STRIKE_RE = /^~~([\s\S]*?)~~/;
  var MARKERS = ["**", "~~", "[c=", "[/c]", ":"];
  var MAX_MARKUP_DEPTH = 16;

  function nextMarker(text, from) {
    var best = -1;
    for (var k = 0; k < MARKERS.length; k++) {
      var at = text.indexOf(MARKERS[k], from);
      if (at !== -1 && (best === -1 || at < best)) best = at;
    }
    return best;
  }

  /* official sd(): the outer style only fills in what a token does not set */
  function inheritStyle(tokens, style) {
    return tokens.map(function (tok) {
      if (tok.type !== "text") return tok;
      return {
        type: "text",
        text: tok.text,
        bold: style.bold != null ? style.bold : tok.bold,
        strikethrough: style.strikethrough != null ? style.strikethrough : tok.strikethrough,
        color: tok.color != null ? tok.color : style.color
      };
    });
  }

  function tokenizeMarkup(text, depth) {
    depth = depth || 0;
    if (depth >= MAX_MARKUP_DEPTH) {
      return text ? [{ type: "text", text: text, bold: false, strikethrough: false }] : [];
    }
    var tokens = [], i = 0, m;
    while (i < text.length) {
      var rest = text.slice(i);
      if ((m = rest.match(EMOJI_RE))) {
        tokens.push({ type: "emoji", code: m[1] });
        i += m[0].length;
        continue;
      }
      if ((m = rest.match(COLOR_RE))) {
        tokens = tokens.concat(inheritStyle(tokenizeMarkup(m[2], depth + 1), { color: m[1] }));
        i += m[0].length;
        continue;
      }
      if ((m = rest.match(BOLD_RE))) {
        tokens = tokens.concat(inheritStyle(tokenizeMarkup(m[1], depth + 1), { bold: true }));
        i += m[0].length;
        continue;
      }
      if ((m = rest.match(STRIKE_RE))) {
        tokens = tokens.concat(inheritStyle(tokenizeMarkup(m[1], depth + 1), { strikethrough: true }));
        i += m[0].length;
        continue;
      }
      var stop = nextMarker(text, i + 1);
      var end = stop === -1 ? text.length : stop;
      tokens.push({ type: "text", text: text.slice(i, end), bold: false, strikethrough: false });
      i = end;
    }
    return tokens;
  }

  function markupLines(markup) {
    return String(markup).split("\n").map(function (line) {
      var centered = line.match(/^\[center\]([\s\S]*)\[\/center\]$/);
      return { centered: !!centered, tokens: tokenizeMarkup(centered ? centered[1] : line, 0) };
    });
  }

  function markupTokenNode(tok, emojis) {
    if (tok.type === "emoji") {
      var url = emojis && emojis[tok.code];
      if (!url) return el("span", { "class": "xoAs7E" }, ["[" + tok.code + "]"]);
      var img = el("img", {
        "class": "OXw_AK", src: url, alt: ":" + tok.code + ":",
        decoding: "async", draggable: "false"
      });
      /* the official component swaps in the [code] placeholder when the image fails */
      img.addEventListener("error", function () {
        if (img.parentNode) img.parentNode.replaceChild(el("span", { "class": "xoAs7E" }, ["[" + tok.code + "]"]), img);
      });
      return img;
    }
    var cls = [tok.bold ? "xnvnei" : "", tok.strikethrough ? "spkUWN" : "", tok.color ? "smLQQW" : ""]
      .filter(Boolean).join(" ");
    var span = el("span", cls ? { "class": cls } : null);
    if (tok.color) span.style.setProperty("--markup-color", tok.color);
    span.textContent = tok.text;
    return span;
  }

  function markupNode(markup, emojis, className) {
    var box = el("div", { "class": "Dc0e4t" + (className ? " " + className : " rd-preview-text") });
    var lines = markupLines(markup);
    lines.forEach(function (line, i) {
      var lineEl = el("span", line.centered ? { "class": "rLQJAK" } : null);
      line.tokens.forEach(function (tok) { lineEl.appendChild(markupTokenNode(tok, emojis)); });
      box.appendChild(lineEl);
      if (i < lines.length - 1) box.appendChild(el("br"));
    });
    return box;
  }

  /* ================= 正文编辑器（上栏编辑 / 下栏预览） ================= */

  var COLOR_SWATCHES = [
    "#5e5e5e", "#161616", "#23c7c9", "#0ec0cb", "#4a90e2", "#5f27cd",
    "#e056fd", "#eb3b5a", "#fa8231", "#f7b731", "#20bf6b", "#8854d0"
  ];

  function normalizeColor(value) {
    var s = String(value || "").trim().replace(/^#/, "").toLowerCase();
    if (!/^[0-9a-f]{3}$/.test(s) && !/^[0-9a-f]{6}$/.test(s)) return null;
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    return "#" + s;
  }

  function stopBlur(e) { e.preventDefault(); }

  function contentEditor(textarea, emojis) {
    var codes = Object.keys(emojis || {}).sort();
    var preview = el("div", { "class": "rd-preview" });
    var placeholder = el("div", { "class": "rd-preview-empty" }, ["（正文为空，这里会实时显示渲染效果）"]);
    /* caret is remembered so toolbar clicks can insert at the last position even
       if the textarea has lost focus */
    var caret = { start: textarea.value.length, end: textarea.value.length };
    var painted = 0;

    function rememberCaret() {
      if (typeof textarea.selectionStart === "number" && document.activeElement === textarea) {
        caret.start = textarea.selectionStart;
        caret.end = textarea.selectionEnd;
      }
    }

    function paint() {
      painted = 0;
      var markup = textarea.value;
      preview.innerHTML = "";
      if (!markup.trim()) { preview.appendChild(placeholder); return; }
      preview.appendChild(markupNode(markup, emojis));
    }

    function sync() {
      rememberCaret();
      if (painted) return;
      painted = (window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); })(paint);
    }

    /* replace the selection with plain text (an emoji tag) - no wrapping */
    function insertRaw(text) {
      rememberCaret();
      var value = textarea.value;
      var start = Math.min(caret.start, value.length);
      var end = Math.min(Math.max(caret.end, start), value.length);
      textarea.value = value.slice(0, start) + text + value.slice(end);
      var next = start + text.length;
      caret.start = caret.end = next;
      textarea.focus();
      try { textarea.setSelectionRange(next, next); } catch (err) {}
      sync();
    }

    /* wrap the selection with `before`/`after`. With nothing selected the tags are
       inserted with a placeholder inside, kept selected so typing replaces it. */
    function applyTag(before, after, placeholder) {
      rememberCaret();
      var value = textarea.value;
      var start = Math.min(caret.start, value.length);
      var end = Math.min(Math.max(caret.end, start), value.length);
      var picked = value.slice(start, end);
      var body = picked || placeholder || "";
      textarea.value = value.slice(0, start) + before + body + after + value.slice(end);
      var innerStart = start + before.length;
      var innerEnd = innerStart + body.length;
      textarea.focus();
      if (picked) {
        var c = innerEnd + after.length;
        caret.start = caret.end = c;
        try { textarea.setSelectionRange(c, c); } catch (err) {}
      } else {
        caret.start = innerStart;
        caret.end = innerEnd;
        try { textarea.setSelectionRange(innerStart, innerEnd); } catch (err) {}
      }
      sync();
    }

    /* [center] only takes effect when it wraps the whole line, so expand the
       selection to full lines and tag each of them (clicking again removes them) */
    function applyCenter() {
      rememberCaret();
      var value = textarea.value;
      var start = Math.min(caret.start, value.length);
      var end = Math.min(Math.max(caret.end, start), value.length);
      var lineStart = value.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
      var nl = value.indexOf("\n", end);
      var lineEnd = nl === -1 ? value.length : nl;
      var block = value.slice(lineStart, lineEnd);
      var oldLines = block.split("\n");
      var CENTERED = /^\[center\]([\s\S]*)\[\/center\]$/;

      if (!oldLines.some(function (line) { return !!line.trim(); })) {
        /* empty line(s): drop a centered placeholder instead of empty tags */
        applyTag("[center]", "[/center]", "居中文字");
        return;
      }

      var allCentered = oldLines.every(function (line) { return !line.trim() || CENTERED.test(line); });
      var newLines = oldLines.map(function (line) {
        if (!line.trim()) return line;
        if (allCentered) return line.replace(CENTERED, "$1");
        return CENTERED.test(line) ? line : "[center]" + line + "[/center]";
      });

      /* keep the caret/selection on the same characters after the rewrite */
      function mapPos(pos) {
        if (pos <= lineStart) return pos;
        if (pos >= lineEnd) return pos + (newLines.join("\n").length - block.length);
        var rel = pos - lineStart;
        var idx = 0, acc = 0;
        while (idx < oldLines.length - 1 && rel > acc + oldLines[idx].length) { acc += oldLines[idx].length + 1; idx++; }
        var oldOffset = rel - acc;
        var newAcc = 0;
        for (var k = 0; k < idx; k++) newAcc += newLines[k].length + 1;
        var changed = newLines[idx] !== oldLines[idx];
        var shift = changed ? (allCentered ? -"[center]".length : "[center]".length) : 0;
        return lineStart + newAcc + oldOffset + shift;
      }

      var next = newLines.join("\n");
      var nextStart = mapPos(start), nextEnd = mapPos(end);
      textarea.value = value.slice(0, lineStart) + next + value.slice(lineEnd);
      caret.start = nextStart;
      caret.end = nextEnd;
      textarea.focus();
      try { textarea.setSelectionRange(nextStart, nextEnd); } catch (err) {}
      sync();
    }

    textarea.addEventListener("input", sync);
    textarea.addEventListener("keyup", rememberCaret);
    textarea.addEventListener("mouseup", rememberCaret);
    textarea.addEventListener("blur", function () {
      /* blur means activeElement is already gone, so read the selection directly */
      if (typeof textarea.selectionStart === "number") {
        caret.start = textarea.selectionStart;
        caret.end = textarea.selectionEnd;
      }
    });

    var emojiGrid = el("div", { "class": "rd-emoji-grid" });
    if (!codes.length) {
      emojiGrid.appendChild(el("div", { "class": "rd-hint", style: "margin:0" }, ["本地数据里没有表情（emojis 为空）。"]));
    }
    codes.forEach(function (code) {
      emojiGrid.appendChild(el("button", {
        type: "button", "class": "rd-emoji", title: "插入 :" + code + ":",
        onmousedown: stopBlur,
        onclick: function () { insertRaw(":" + code + ":"); }
      }, [el("img", { src: emojis[code], alt: ":" + code + ":", draggable: "false" })]));
    });

    var styleRow = el("div", { "class": "rd-style-row" }, [
      el("button", {
        type: "button", "class": "rd-style-btn", title: "插入 **粗体**", style: "font-weight:700",
        onmousedown: stopBlur, onclick: function () { applyTag("**", "**", "粗体文字"); }
      }, ["粗体"]),
      el("button", {
        type: "button", "class": "rd-style-btn", title: "插入 ~~删除线~~", style: "text-decoration:line-through",
        onmousedown: stopBlur, onclick: function () { applyTag("~~", "~~", "删除线文字"); }
      }, ["删除线"]),
      el("button", {
        type: "button", "class": "rd-style-btn", title: "插入 [center]居中[/center]（整行居中，再点一次取消）",
        onmousedown: stopBlur, onclick: applyCenter
      }, ["居中"])
    ]);

    var colorInput = el("input", { type: "color", value: "#5e5e5e", title: "自由选色" });
    var hexInput = el("input", { type: "text", value: "#5e5e5e", placeholder: "#5e5e5e", spellcheck: "false" });

    function showColor(hex) {
      var c = normalizeColor(hex);
      if (!c) return null;
      colorInput.value = c;
      hexInput.value = c;
      return c;
    }

    function applyColor(value) {
      var typed = value == null ? "" : String(value).trim();
      var c;
      if (typed) {
        c = normalizeColor(typed);
        if (!c) { toast("颜色要写成 #5e5e5e 或 #555 这样的十六进制"); return; }
      } else {
        c = normalizeColor(colorInput.value) || "#5e5e5e";
      }
      showColor(c);
      applyTag("[c=" + c + "]", "[/c]", "颜色文字");
    }

    var palette = el("div", { "class": "rd-palette" });
    COLOR_SWATCHES.forEach(function (hex) {
      palette.appendChild(el("button", {
        type: "button", "class": "rd-swatch", title: hex + "：点一下插入颜色标签",
        style: "background:" + hex, onmousedown: stopBlur,
        onclick: function () { applyColor(hex); }
      }));
    });

    colorInput.addEventListener("input", function () { hexInput.value = colorInput.value; });
    colorInput.addEventListener("change", function () { hexInput.value = colorInput.value; });
    hexInput.addEventListener("input", function () {
      var c = normalizeColor(hexInput.value);
      if (c) colorInput.value = c;
    });
    hexInput.addEventListener("blur", function () {
      var c = normalizeColor(hexInput.value);
      if (c) showColor(c);
    });
    hexInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); applyColor(hexInput.value); }
    });

    var node = el("div", { "class": "rd-markup" }, [
      el("div", { "class": "rd-pane" }, [
        el("div", { "class": "rd-pane-head" }, [
          el("b", null, ["上栏 · 正文（可编辑）"]),
          el("span", { "class": "rd-pane-hint" }, ["按钮在光标处插入，选中文字时直接包住"])
        ]),
        el("div", { "class": "rd-tool" }, [
          el("div", { "class": "rd-tool-head" }, [
            el("span", null, ["专用表情"]),
            el("span", { "class": "rd-pane-hint" }, [codes.length + " 个 · 鼠标悬停可看代码"])
          ]),
          emojiGrid
        ]),
        el("div", { "class": "rd-tool" }, [
          el("div", { "class": "rd-tool-head" }, [
            el("span", null, ["样式"]),
            el("span", { "class": "rd-pane-hint" }, ["选中文字后点按钮套用，未选中则插入占位文字"])
          ]),
          styleRow
        ]),
        el("div", { "class": "rd-tool" }, [
          el("div", { "class": "rd-tool-head" }, [
            el("span", null, ["色彩标签"]),
            el("span", { "class": "rd-pane-hint" }, ["格式 [c=#5e5e5e]文本[/c]"])
          ]),
          palette,
          el("div", { "class": "rd-color-row" }, [
            el("label", null, ["自由选色"]),
            colorInput,
            hexInput,
            el("button", {
              type: "button", "class": "rd-btn", onmousedown: stopBlur,
              onclick: function () { applyColor(hexInput.value); }
            }, ["插入颜色"])
          ])
        ]),
        textarea
      ]),
      el("div", { "class": "rd-pane rd-pane-preview" }, [
        el("div", { "class": "rd-pane-head" }, [
          el("b", null, ["下栏 · 实时预览（不可编辑）"]),
          el("span", { "class": "rd-pane-hint" }, ["与详情页同一套标记解析"])
        ]),
        preview
      ])
    ]);

    paint();
    return node;
  }

  /* ================= 文字帖封面：素材库 / 色板 / 实时预览 =================
     The cover is the same 741x509 SVG the channel renders: a background canvas
     (fallback rect + image + gradient wash) and a content canvas whose
     foreignObject holds the logo and the cover text. The preview reuses the
     official class names (SM_Lv0 / GAh5G_ / Z_wxUf / W6RWE0 / nHGeUO), so the
     font fallback, spacing and text color are the real ones, not a mock-up. */

  var COVER_W = 741, COVER_H = 509;
  var COVER_PREFIX = "assets/media/text-cover/";
  var COVER_LOGO = "assets/imgs/post-cover-logo.fc1f0e.png";
  var SVG_NS = "http://www.w3.org/2000/svg";
  var XLINK_NS = "http://www.w3.org/1999/xlink";
  var coverPreviewSeq = 0;

  var COVER_GRADIENT_SWATCHES = [
    "#23c7c9", "#0ec0cb", "#4a90e2", "#5f27cd", "#e056fd", "#eb3b5a",
    "#fa8231", "#f7b731", "#20bf6b", "#8854d0", "#161616", "#d9d9d9"
  ];
  var COVER_TEXT_SWATCHES = [
    "#ffffff", "#f7f7f7", "#d9d9d9", "#8c8c8c", "#161616", "#23c7c9",
    "#0ec0cb", "#4a90e2", "#f7b731", "#eb3b5a", "#20bf6b", "#e056fd"
  ];

  function coverFontSize(value) {
    var n = parseInt(value, 10);
    if (!isFinite(n)) n = 40;
    return Math.max(12, Math.min(96, n));
  }

  function isCoverPath(url) {
    return typeof url === "string" && url.indexOf(COVER_PREFIX) === 0;
  }

  function knownTextCovers() {
    var seen = {};
    function add(url) { if (isCoverPath(url)) seen[url] = true; }
    (window.__RD_TEXT_COVERS__ || []).forEach(add);
    [window.__RD_CHANNEL_DATA__, api.store()].forEach(function (source) {
      ((source && source.posts) || []).forEach(function (p) {
        var cp = p && p.coverParams;
        if (cp && cp.type === "text") add(cp.backgroundUrl);
      });
    });
    return Object.keys(seen).sort();
  }

  /* http(s) gets a live directory listing from tools/serve.py, so newly dropped
     files show up without regenerating the manifest; file:// uses the manifest */
  function loadTextCovers() {
    var local = knownTextCovers();
    if (window.location.protocol === "file:") return Promise.resolve(local);
    return fetch("/__list-covers", { credentials: "same-origin" }).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (list) {
      if (!Array.isArray(list)) return local;
      var seen = {};
      local.concat(list).forEach(function (url) { if (isCoverPath(url)) seen[url] = true; });
      return Object.keys(seen).sort();
    }).catch(function () { return local; });
  }

  function svgNode(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  /* a cover card: 741x509 background canvas + content canvas, exactly the DOM
     the feed builds for a text post */
  function buildCoverCard(opts) {
    var stage = el("div", { "class": "rd-cover-stage" });
    var gradientId = "rd-cover-gradient-" + (++coverPreviewSeq);
    var outer = svgNode("svg", {
      "class": "SM_Lv0 KP3O0U",
      viewBox: "0 0 " + COVER_W + " " + COVER_H,
      width: COVER_W, height: COVER_H, focusable: "false", "aria-hidden": "true"
    });
    outer.style.setProperty("--text-cover-text-color", opts.textColor);
    outer.style.setProperty("--text-cover-font-size", opts.fontSize + "px");

    var defs = svgNode("defs");
    var gradient = svgNode("linearGradient", { id: gradientId, x1: "0", y1: "0", x2: "0", y2: "1" });
    var opacity = Math.max(0, Math.min(100, opts.maskOpacity == null ? 100 : opts.maskOpacity)) / 100;
    var end = Math.max(1, Math.min(100, opts.maskRange == null ? 94 : opts.maskRange));
    var solid = Math.min(38, end);
    [[0, opacity], [solid, opacity], [end, 0]].forEach(function (pair) {
      gradient.appendChild(svgNode("stop", {
        offset: pair[0] + "%",
        "stop-color": opts.gradient,
        "stop-opacity": pair[1]
      }));
    });
    defs.appendChild(gradient);
    outer.appendChild(defs);

    var background = svgNode("svg", {
      "class": "acF2DO", viewBox: "0 0 741 509", width: "100%", height: "100%",
      preserveAspectRatio: "none"
    });
    background.appendChild(svgNode("rect", { "class": "GAh5G_", width: COVER_W, height: COVER_H }));
    if (opts.background) {
      var image = svgNode("image", {
        x: "0", y: "0", width: COVER_W, height: COVER_H, preserveAspectRatio: "none"
      });
      image.setAttribute("href", opts.background);
      image.setAttributeNS(XLINK_NS, "xlink:href", opts.background);
      image.addEventListener("error", function () {
        if (image.parentNode) image.parentNode.removeChild(image);
      });
      background.appendChild(image);
    }
    /* the server bakes this wash into the uploaded cover; the preview draws it
       over the raw background so the gradient behaves like the real card */
    background.appendChild(svgNode("rect", {
      x: "0", y: "0", width: COVER_W, height: COVER_H, fill: "url(#" + gradientId + ")"
    }));
    outer.appendChild(background);

    var content = svgNode("svg", {
      "class": "cHhgPi", viewBox: "0 0 741 509", width: "100%", height: "100%",
      preserveAspectRatio: "xMidYMid meet"
    });
    var foreign = svgNode("foreignObject", { x: "0", y: "0", width: COVER_W, height: COVER_H });
    var wrap = document.createElement("div");
    wrap.className = "Z_wxUf";
    var logo = document.createElement("img");
    logo.className = "W6RWE0";
    logo.src = COVER_LOGO;
    logo.alt = "";
    logo.draggable = false;
    var text = document.createElement("div");
    text.className = "nHGeUO";
    /* the feed renders the title as rich markup (emojis, color, bold,
       strikethrough), so the preview uses the same tokenizer/classes */
    text.appendChild(markupNode(opts.title, opts.emojis, "hCI8vd"));
    wrap.appendChild(logo);
    wrap.appendChild(text);
    foreign.appendChild(wrap);
    content.appendChild(foreign);
    outer.appendChild(content);

    stage.appendChild(outer);
    return stage;
  }

  /* The official service bakes coverParams into the image the feed shows as the
     text-cover background (coverUrl). Do the same locally so a saved post looks
     exactly like the preview: background + the same vertical gradient wash.
     Returns null when the canvas cannot be exported (file:// images are
     cross-origin); the caller then falls back to the raw background. */
  function renderCoverImage(cp) {
    return new Promise(function (resolve) {
      var canvas = document.createElement("canvas");
      canvas.width = COVER_W;
      canvas.height = COVER_H;
      var ctx = canvas.getContext("2d");
      var done = false;
      var timer = setTimeout(function () { finish(null); }, 5000);

      function finish(url) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(url || null);
      }

      if (!ctx) { finish(null); return; }

      function paintGradient() {
        var hex = normalizeColor(cp.gradientColor) || "#23c7c9";
        var r = parseInt(hex.slice(1, 3), 16);
        var g = parseInt(hex.slice(3, 5), 16);
        var b = parseInt(hex.slice(5, 7), 16);
        var opacity = Math.max(0, Math.min(100, cp.maskOpacity == null ? 100 : cp.maskOpacity)) / 100;
        var end = Math.max(1, Math.min(100, cp.maskRange == null ? 94 : cp.maskRange)) / 100;
        var solid = Math.min(0.38, end);
        var gradient = ctx.createLinearGradient(0, 0, 0, COVER_H);
        gradient.addColorStop(0, "rgba(" + r + "," + g + "," + b + "," + opacity + ")");
        gradient.addColorStop(solid, "rgba(" + r + "," + g + "," + b + "," + opacity + ")");
        gradient.addColorStop(end, "rgba(" + r + "," + g + "," + b + ",0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, COVER_W, COVER_H);
        var url = null;
        try { url = canvas.toDataURL("image/jpeg", 0.85); } catch (e) { url = null; }
        finish(url);
      }

      ctx.fillStyle = "#d9d9d9";
      ctx.fillRect(0, 0, COVER_W, COVER_H);
      if (!cp.backgroundUrl) { paintGradient(); return; }
      var image = new Image();
      image.onload = function () {
        try { ctx.drawImage(image, 0, 0, COVER_W, COVER_H); } catch (e) {}
        paintGradient();
      };
      image.onerror = paintGradient;
      image.src = cp.backgroundUrl;
    });
  }

  function coverPalette(value, swatches, onChange, fallback) {
    var initial = normalizeColor(value) || normalizeColor(fallback) || "#23c7c9";
    var current = initial;
    var colorInput = el("input", { type: "color", value: initial, title: "自由选色" });
    var hexInput = el("input", { type: "text", value: initial, spellcheck: "false" });
    var palette = el("div", { "class": "rd-palette" });
    var buttons = [];

    function paint(hex, fire) {
      var c = normalizeColor(hex);
      if (!c) return false;
      current = c;
      colorInput.value = c;
      hexInput.value = c;
      buttons.forEach(function (b) { b.classList.toggle("on", b.dataset.color === c); });
      if (fire) onChange(c);
      return true;
    }

    swatches.forEach(function (hex) {
      var swatch = el("button", {
        type: "button", "class": "rd-swatch", title: hex, "data-color": hex,
        style: "background:" + hex,
        onclick: function () { paint(hex, true); }
      });
      buttons.push(swatch);
      palette.appendChild(swatch);
    });

    colorInput.addEventListener("input", function () { paint(colorInput.value, true); });
    colorInput.addEventListener("change", function () { paint(colorInput.value, true); });
    hexInput.addEventListener("input", function () { paint(hexInput.value, true); });
    hexInput.addEventListener("blur", function () {
      if (!paint(hexInput.value, false)) hexInput.value = current;
    });
    hexInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); paint(hexInput.value, true); }
    });
    paint(initial, false);

    return {
      node: el("div", { "class": "rd-cover-color" }, [
        palette,
        el("div", { "class": "rd-color-row" }, [colorInput, hexInput])
      ]),
      get: function () { return normalizeColor(hexInput.value) || current; }
    };
  }

  function persist(msg) {
    var ok = api.save();
    if (!ok) {
      toast("保存失败：浏览器本地存储已满，请改用图片链接，或导出后手动替换 data/dataset.js");
      return false;
    }
    toast(msg || "已保存");
    setTimeout(function () { window.location.reload(); }, 350);
    return true;
  }

  function openForm(post) {
    var isNew = !post;
    var model = post ? JSON.parse(JSON.stringify(post)) : {
      id: newId(), type: "pic", title: "", content: "", coverUrl: null, coverAspectRatio: null,
      coverParams: null, assets: [], author: { name: "", avatar: "" },
      displayParams: { authorNameColor: null, detailAuthorNameColor: null },
      likedBy: [], categories: [], isFavorited: false, isNew: false
    };
    var images = (model.assets || []).filter(function (a) { return a.type === "image"; })
      .map(function (a) { return { url: a.url, width: a.width || 0, height: a.height || 0 }; });
    var music = (model.assets || []).filter(function (a) { return a.type === "music"; })[0] || null;
    var cp = model.coverParams || {};
    var emojis = api.store().emojis ||
      (window.__RD_CHANNEL_DATA__ && window.__RD_CHANNEL_DATA__.emojis) || {};

    var f = {
      type: el("select", null, ["pic", "text", "music"].map(function (t) {
        var o = el("option", { value: t }, [t === "pic" ? "图片帖 pic" : t === "text" ? "文字帖 text" : "音乐帖 music"]);
        if (model.type === t) o.selected = true;
        return o;
      })),
      name: el("input", { type: "text", value: (model.author && model.author.name) || "", placeholder: "用户名" }),
      avatar: el("input", { type: "text", value: (model.author && model.author.avatar) || "", placeholder: "头像地址或 data: 链接" }),
      content: el("textarea", {
        "class": "rd-content",
        placeholder: "正文内容（支持 :LlGU: 表情、[c=#5e5e5e]颜色[/c]、**粗体**、~~删除线~~）"
      }),
      title: el("textarea", {
        "class": "rd-cover-title", rows: "2",
        placeholder: "封面文字（文字帖用作封面坐标文字，可换行）"
      }),
      bg: el("input", {
        type: "text", value: cp.backgroundUrl || "", "class": "rd-cover-link-input",
        placeholder: "也可粘贴图片地址"
      }),
      fontSize: el("input", { type: "number", min: "12", max: "96", step: "1", value: String(cp.fontSize || 40) }),
      musicUrl: el("input", { type: "text", value: music ? music.url : "", placeholder: "音频地址（mp3 等）" }),
      musicName: el("input", { type: "text", value: music ? music.name || "" : "", placeholder: "曲名" }),
      musicArtist: el("input", { type: "text", value: music ? music.artist || "" : "", placeholder: "艺人" }),
      musicDur: el("input", { type: "text", value: music && music.durationSec ? music.durationSec : "", placeholder: "时长（秒）" }),
      fav: el("input", { type: "checkbox" })
    };
    f.content.value = model.content || "";
    f.title.value = model.title || "";
    f.fav.checked = !!model.isFavorited;

    /* ---------- 文字帖封面：素材库 + 色板 + 实时预览 ---------- */
    var gradientPicker = coverPalette(cp.gradientColor || "#23c7c9", COVER_GRADIENT_SWATCHES, updateCoverPreview);
    var textPicker = coverPalette(cp.textColor || "#ffffff", COVER_TEXT_SWATCHES, updateCoverPreview, "#ffffff");
    var previewStage = el("div");
    var previewBox = el("div", { "class": "rd-cover-preview" }, [
      el("div", { "class": "rd-cover-label" }, [
        el("span", null, ["封面预览"]),
        el("span", { "class": "rd-pane-hint" }, ["741×509 · 与频道卡片同结构"])
      ]),
      previewStage
    ]);
    var coverList = knownTextCovers();
    var bgStrip = el("div", { "class": "rd-cover-bgs" });
    var linkRow = el("div", { "class": "rd-cover-link", style: "display:none" }, [
      el("label", null, ["链接"]),
      f.bg
    ]);

    function toggleLink() {
      var show = linkRow.style.display === "none";
      linkRow.style.display = show ? "flex" : "none";
      if (show) {
        f.bg.focus();
        try { f.bg.select(); } catch (e) {}
      }
    }

    function afterBgChange() {
      renderBgStrip();
      updateCoverPreview();
    }

    function renderBgStrip() {
      bgStrip.innerHTML = "";
      var current = f.bg.value.trim();
      var list = coverList.slice();
      if (current && list.indexOf(current) === -1) list.unshift(current);
      bgStrip.appendChild(el("button", {
        type: "button", "class": "rd-cover-thumb rd-cover-none" + (current ? "" : " on"),
        title: "不使用背景图",
        onclick: function () { f.bg.value = ""; afterBgChange(); }
      }, [el("span", null, ["无背景"])]));
      list.forEach(function (url, i) {
        bgStrip.appendChild(el("button", {
          type: "button", "class": "rd-cover-thumb" + (url === current ? " on" : ""),
          title: "选择这张背景图", "aria-label": "背景图 " + (i + 1),
          onclick: function () { f.bg.value = url; afterBgChange(); }
        }, [el("img", { src: url, alt: "背景图", draggable: "false" })]));
      });
      bgStrip.appendChild(el("button", {
        type: "button", "class": "rd-cover-thumb rd-cover-upload", title: "上传背景图",
        onclick: function () {
          pickFile("image/*").then(function (file) {
            if (!file) return;
            readImage(file).then(function (r) {
              f.bg.value = r.url;
              afterBgChange();
              toast("背景图已载入");
            });
          });
        }
      }, [el("b", null, ["+"]), el("span", null, ["上传"])]));
    }

    function updateCoverPreview() {
      previewStage.innerHTML = "";
      previewStage.appendChild(buildCoverCard({
        background: f.bg.value.trim(),
        gradient: gradientPicker.get(),
        textColor: textPicker.get(),
        fontSize: coverFontSize(f.fontSize.value),
        maskRange: cp.maskRange,
        maskOpacity: cp.maskOpacity,
        title: f.title.value,
        emojis: emojis
      }));
    }

    f.title.addEventListener("input", updateCoverPreview);
    f.fontSize.addEventListener("input", updateCoverPreview);
    f.fontSize.addEventListener("blur", function () {
      f.fontSize.value = String(coverFontSize(f.fontSize.value));
      updateCoverPreview();
    });
    f.bg.addEventListener("input", updateCoverPreview);
    f.bg.addEventListener("change", function () { renderBgStrip(); updateCoverPreview(); });

    renderBgStrip();
    updateCoverPreview();
    loadTextCovers().then(function (list) {
      coverList = list;
      renderBgStrip();
    });

    /* The title is one field, but it lives in two places: inside the text-cover
       block for text posts (it is the cover text) and above the body for
       picture/music posts (it is the card title). The same DOM node is moved
       instead of keeping two inputs in sync. */
    var titleLabel = el("span", null, ["标题 / 封面文字"]);
    var titleHint = el("span", { "class": "rd-pane-hint" }, ["文字帖用作封面文字，可换行；留空则只显示 Logo"]);
    var titleField = el("div", { "class": "rd-cover-title-field" }, [
      el("div", { "class": "rd-cover-label" }, [titleLabel, titleHint]),
      f.title
    ]);
    var titleSlot = el("div", { "class": "rd-type-title" });
    var coverTitleHost = el("div");

    var imgBox = el("div", { "class": "rd-imgs" });
    function renderImages() {
      imgBox.innerHTML = "";
      images.forEach(function (im, idx) {
        imgBox.appendChild(el("div", { "class": "cell" }, [
          el("img", { src: im.url }),
          el("button", { title: "移除", onclick: function () { images.splice(idx, 1); renderImages(); } }, ["×"])
        ]));
      });
    }
    renderImages();

    var urlInput = el("input", { type: "text", placeholder: "图片地址" });
    var catBox = el("div");
    (api.store().categories || []).forEach(function (c) {
      var cb = el("input", { type: "checkbox" });
      cb.checked = (model.categories || []).some(function (x) { return String(x) === String(c.id); });
      cb.dataset.id = c.id;
      catBox.appendChild(el("label", { style: "margin-right:10px" }, [cb, " " + c.name]));
    });
    if (!(api.store().categories || []).length) {
      catBox.appendChild(el("span", { "class": "rd-hint" }, ["暂无分类，可在“分类”页添加"]));
    }

    var imageSection = el("div", { "class": "rd-type-section", "data-kind": "pic" }, [
      el("div", { "class": "rd-sec" }, ["图片（图片帖取第一张作封面）"]),
      imgBox,
      el("div", { "class": "rd-row" }, [
        el("label", null, ["添加图片"]),
        urlInput,
        btn("用链接", function () {
          var v = urlInput.value.trim();
          if (!v) return;
          images.push({ url: v, width: 0, height: 0 });
          urlInput.value = "";
          renderImages();
        }),
        btn("上传", function () {
          pickFile("image/*").then(function (file) {
            if (!file) return;
            readImage(file).then(function (r) { images.push(r); renderImages(); toast("图片已载入"); });
          });
        })
      ])
    ]);

    var textSection = el("div", { "class": "rd-type-section", "data-kind": "text" }, [
      el("div", { "class": "rd-sec" }, ["文字帖封面"]),
      el("div", { "class": "rd-cover" }, [
        coverTitleHost,
        el("div", null, [
          el("div", { "class": "rd-cover-label" }, [
            el("span", null, ["背景图"]),
            el("span", { "class": "rd-cover-label-right" }, [
              el("span", { "class": "rd-pane-hint" }, ["点缩略图选择，或上传"]),
              el("button", { type: "button", "class": "rd-link-toggle", onclick: toggleLink }, ["链接"])
            ])
          ]),
          bgStrip,
          linkRow
        ]),
        el("div", { "class": "rd-cover-cols" }, [
          el("div", null, [
            el("div", { "class": "rd-cover-label" }, [el("span", null, ["渐变色"])]),
            gradientPicker.node
          ]),
          el("div", null, [
            el("div", { "class": "rd-cover-label" }, [el("span", null, ["文字色"])]),
            textPicker.node
          ])
        ]),
        el("div", { "class": "rd-cover-size" }, [
          el("label", null, ["字号"]),
          f.fontSize,
          el("span", { "class": "rd-pane-hint" }, ["px · 12–96"])
        ]),
        previewBox
      ])
    ]);

    var musicSection = el("div", { "class": "rd-type-section", "data-kind": "music" }, [
      el("div", { "class": "rd-sec" }, ["音乐帖"]),
      row("音频", f.musicUrl, btn("上传", function () {
        pickFile("audio/*").then(function (file) {
          if (!file) return;
          var fr = new FileReader();
          fr.onload = function () {
            f.musicUrl.value = fr.result;
            if (!f.musicName.value) f.musicName.value = file.name;
          };
          fr.readAsDataURL(file);
        });
      })),
      row("曲名", f.musicName),
      row("艺人", f.musicArtist),
      row("时长(秒)", f.musicDur)
    ]);

    var body = el("div", { "class": "bd" }, [
      row("类型", f.type),
      row("用户名", f.name),
      row("头像", f.avatar, btn("上传头像", function () {
        pickFile("image/*").then(function (file) {
          if (!file) return;
          readImage(file).then(function (r) { f.avatar.value = r.url; toast("头像已载入"); });
        });
      })),
      titleSlot,
      el("div", { "class": "rd-sec" }, ["正文"]),
      contentEditor(f.content, emojis),
      imageSection,
      textSection,
      musicSection,
      el("div", { "class": "rd-sec" }, ["其他"]),
      row("分类", catBox),
      row("收藏", f.fav)
    ]);

    /* only the block that belongs to the selected post type stays visible */
    function syncTypeSections() {
      var type = f.type.value;
      if (type === "text") {
        coverTitleHost.appendChild(titleField);
        titleLabel.textContent = "标题 / 封面文字";
        titleHint.textContent = "文字帖用作封面文字，可换行；留空则只显示 Logo";
        f.title.placeholder = "封面文字（文字帖用作封面坐标文字，可换行）";
      } else {
        titleSlot.appendChild(titleField);
        titleLabel.textContent = "标题";
        titleHint.textContent = "显示在卡片标题处";
        f.title.placeholder = "标题（显示在卡片标题处）";
      }
      imageSection.style.display = type === "pic" ? "" : "none";
      textSection.style.display = type === "text" ? "" : "none";
      musicSection.style.display = type === "music" ? "" : "none";
      if (type === "text") updateCoverPreview();
    }
    f.type.addEventListener("change", syncTypeSections);
    syncTypeSections();

    var mask = document.getElementById("rd-ed-mask");
    mask.innerHTML = "";
    var cancelBtn = btn("取消", function () { mask.className = ""; });
    var saveBtn = btn("保存", function () { savePost(); }, "primary");
    var saving = false;
    mask.appendChild(el("div", { id: "rd-ed-form" }, [
      el("div", { "class": "hd" }, [isNew ? "新增帖子" : "编辑帖子"]),
      body,
      el("div", { "class": "ft" }, [
        cancelBtn,
        saveBtn
      ])
    ]));
    mask.className = "open";

    function commitPost(next) {
      var store = api.store();
      var idx = -1;
      for (var i = 0; i < store.posts.length; i++) {
        if (String(store.posts[i].id) === String(next.id)) { idx = i; break; }
      }
      if (idx >= 0) store.posts[idx] = next; else store.posts.unshift(next);
      mask.className = "";
      persist(isNew ? "已新增帖子" : "已更新帖子");
    }

    function savePost() {
      if (saving) return;
      saving = true;
      var type = f.type.value;
      var assets = images.map(function (im) {
        return { type: "image", url: im.url, width: im.width || 0, height: im.height || 0 };
      });
      var coverUrl = null;
      var coverAspectRatio = null;
      if (images.length) {
        coverUrl = images[0].url;
        if (images[0].width && images[0].height) coverAspectRatio = images[0].width / images[0].height;
      }
      if (type === "music" && f.musicUrl.value.trim()) {
        assets.push({
          type: "music",
          url: f.musicUrl.value.trim(),
          name: f.musicName.value.trim() || undefined,
          artist: f.musicArtist.value.trim() || undefined,
          coverUrl: coverUrl || undefined,
          durationSec: parseInt(f.musicDur.value, 10) || undefined
        });
      }
      var coverParams = null;
      if (type === "text") {
        coverParams = {
          type: "text",
          coordinateText: f.title.value,
          backgroundUrl: f.bg.value.trim(),
          gradientColor: gradientPicker.get() || "#23c7c9",
          textColor: textPicker.get() || "#ffffff",
          fontSize: coverFontSize(f.fontSize.value),
          maskRange: 94,
          maskOpacity: 100,
          backgroundBlur: 0
        };
      } else if (type === "music") {
        coverParams = {
          type: "music",
          template: "fluid",
          fluid: {
            scale: 1, yStretch: 3.2, warp: 0.25, edgePos: 0.41, edgeWidth: 0.2,
            speed: 0.062, windSpeed: 0,
            colorOverrides: { shadowGray: "#d7d7d7", accentGlow: "#47d5d9" }
          }
        };
      }
      var cats = [];
      Array.prototype.forEach.call(catBox.querySelectorAll("input[type=checkbox]"), function (cb) {
        if (cb.checked) cats.push(Number(cb.dataset.id));
      });
      var next = {
        id: model.id,
        type: type,
        title: f.title.value.trim() || null,
        content: f.content.value,
        coverUrl: coverUrl,
        coverAspectRatio: coverAspectRatio,
        coverParams: coverParams,
        assets: assets,
        author: { name: f.name.value.trim() || "匿名", avatar: f.avatar.value.trim() },
        displayParams: { authorNameColor: null, detailAuthorNameColor: null },
        likedBy: model.likedBy || [],
        categories: cats,
        isFavorited: f.fav.checked,
        isNew: false,
        seed: false
      };

      if (type !== "text") { commitPost(next); return; }

      /* bake the text cover once, so the feed background matches the preview */
      saveBtn.disabled = true;
      cancelBtn.disabled = true;
      saveBtn.textContent = "保存中…";
      renderCoverImage(coverParams).catch(function () { return null; }).then(function (baked) {
        if (baked) {
          next.coverUrl = baked;
          next.coverAspectRatio = COVER_W / COVER_H;
        } else if (coverParams.backgroundUrl) {
          next.coverUrl = coverParams.backgroundUrl;
          next.coverAspectRatio = COVER_W / COVER_H;
        }
        commitPost(next);
      });
    }
  }

  function render() {
    var body = document.getElementById("rd-ed-body");
    if (!body) return;
    body.innerHTML = "";
    var store = api.store();
    var tabs = document.getElementById("rd-ed-tabs");
    Array.prototype.forEach.call(tabs.children, function (b) {
      b.className = b.dataset.tab === state.tab ? "on" : "";
    });

    if (state.tab === "posts") {
      var mode = store.mode || "pure";
      body.appendChild(el("div", { "class": "rd-row" }, [
        el("label", null, ["模式"]),
        btn("纯净", function () { api.setMode("pure"); persist("已切换到纯净模式"); }, mode === "pure" ? "primary" : ""),
        btn("原生", function () { api.setMode("native"); persist("已切换到原生模式"); }, mode === "native" ? "primary" : ""),
        el("span", { "class": "rd-hint", style: "margin:0" }, [mode === "pure" ? "不显示官方贴文，仅显示你创建的" : "显示本地内置的官方贴文数据"])
      ]));
      body.appendChild(el("div", { "class": "rd-hint" }, ["共 " + store.posts.length + " 条帖子，修改后页面自动刷新。"]));
      store.posts.forEach(function (p, i) {
        var cover = p.coverUrl || (p.assets && p.assets[0] && p.assets[0].url) || "";
        var item = el("div", { "class": "rd-item" });
        if (cover) item.appendChild(el("img", { src: cover }));
        else item.appendChild(el("div", { "class": "ph" }));
        item.appendChild(
          el("div", { "class": "meta" }, [
            el("div", { "class": "t" }, [(p.author && p.author.name) || "匿名", " · ", p.type, p.isFavorited ? " · 已收藏" : ""]),
            el("div", { "class": "c" }, [(p.content || "").replace(/\s+/g, " ") || "（无正文）"])
          ])
        );
        item.appendChild(
          el("div", { "class": "ops" }, [
            el("button", { onclick: function () { openForm(p); } }, ["编辑"]),
            el("button", { onclick: function () { move(i, -1); } }, ["上移"]),
            el("button", { onclick: function () { move(i, 1); } }, ["下移"]),
            el("button", { onclick: function () { remove(p); } }, ["删除"])
          ])
        );
        body.appendChild(item);
      });
    } else if (state.tab === "account") {
      var nick = el("input", { type: "text", value: (store.profile && store.profile.nickname) || "" });
      body.appendChild(row("昵称", nick));
      body.appendChild(el("div", { "class": "rd-hint" }, ["昵称用于点赞列表等处的本地用户显示。"]));
      body.appendChild(btn("保存", function () {
        store.profile = store.profile || {};
        store.profile.nickname = nick.value.trim() || "罗德岛干员";
        persist("已保存昵称");
      }, "primary"));
    } else if (state.tab === "cats") {
      body.appendChild(el("div", { "class": "rd-hint" }, ["分类会显示在页面左下角的筛选器里，id 需为正整数。"]));
      store.categories.forEach(function (c, i) {
        var idI = el("input", { type: "text", value: c.id, style: "width:70px" });
        var nameI = el("input", { type: "text", value: c.name });
        var sortI = el("input", { type: "text", value: c.sortOrder, style: "width:60px" });
        body.appendChild(el("div", { "class": "rd-row" }, [
          el("label", null, ["分类 " + (i + 1)]), idI, nameI, sortI,
          btn("删除", function () { store.categories.splice(i, 1); persist("已删除分类"); }, "danger")
        ]));
        c._inputs = [idI, nameI, sortI];
      });
      body.appendChild(el("div", { "class": "rd-row" }, [
        btn("新增分类", function () {
          store.categories.push({ id: (store.categories.length + 1) * 10, name: "新分类", sortOrder: store.categories.length });
          persist("已添加分类");
        }),
        btn("保存分类", function () {
          store.categories.forEach(function (c) {
            if (!c._inputs) return;
            c.id = parseInt(c._inputs[0].value, 10) || c.id;
            c.name = c._inputs[1].value.trim() || c.name;
            c.sortOrder = parseInt(c._inputs[2].value, 10) || 0;
            delete c._inputs;
          });
          persist("已保存分类");
        }, "primary")
      ]));
    } else if (state.tab === "data") {
      body.appendChild(el("div", { "class": "rd-hint" }, [
        "本地数据保存在浏览器 localStorage。导出的 ZIP 里是 dataset.json 加上贴文引用的全部媒体文件",
        "（assets/media/... 目录结构），解压后覆盖 docs/ 即可完整还原。",
        "导入时若本地服务器正在运行，媒体文件会直接写回 docs/；否则会内嵌进本地数据。"
      ]));
      body.appendChild(el("div", { "class": "rd-row" }, [
        btn("导出 ZIP（含媒体）", function () {
          exportZip().catch(function (e) { toast("导出失败：" + (e && e.message || e)); });
        }),
        btn("导入 ZIP", function () {
          pickFile(".zip,application/zip,application/json").then(function (file) {
            if (!file) return;
            if (/\.json$/i.test(file.name)) { importJsonFile(file); return; }
            importZipFile(file).catch(function (e) { toast("导入失败：" + (e && e.message || e)); });
          });
        }),
        btn("恢复默认", function () {
          if (window.confirm("恢复为初始示例数据？当前修改会丢失。")) { api.reset(); persist("已恢复默认数据"); }
        }, "danger")
      ]));
      body.appendChild(el("div", { "class": "rd-row" }, [
        btn("写入 data/dataset.js（需本地服务器）", function () { saveToDisk(store); })
      ]));
    }
  }

  function move(i, dir) {
    var posts = api.store().posts;
    var j = i + dir;
    if (j < 0 || j >= posts.length) return;
    var tmp = posts[i]; posts[i] = posts[j]; posts[j] = tmp;
    persist("已调整顺序");
  }

  function remove(p) {
    if (!window.confirm("删除这条帖子？")) return;
    var posts = api.store().posts;
    for (var i = 0; i < posts.length; i++) {
      if (String(posts[i].id) === String(p.id)) { posts.splice(i, 1); break; }
    }
    persist("已删除");
  }

  function saveToDisk(store) {
    var payload = JSON.stringify({ categories: store.categories, emojis: store.emojis, posts: store.posts });
    fetch("/__save", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)); })
      .then(function () { toast("已写入 data/dataset.js"); })
      .catch(function () { toast("未检测到本地服务器：请用 tools/serve.py 启动后再试"); });
  }

  function tabBtn(id, text) {
    return el("button", { "data-tab": id, onclick: function () { state.tab = id; render(); } }, [text]);
  }

  /* ================= ZIP 导出 / 导入 =================
     The data tab used to export a bare JSON file, which lost every media file a
     post pointed at. The export is now a .zip that mirrors the site layout:

       dataset.json               the data (categories / emojis / posts)
       assets/media/...           every media file the posts reference

     Unzipping it over docs/ restores the whole site. Zips are written with the
     "stored" method (no compression - the media is already compressed), and the
     reader also understands deflated entries through DecompressionStream. */
  var CRC_TABLE = null;

  function crcTable() {
    if (CRC_TABLE) return CRC_TABLE;
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    CRC_TABLE = t;
    return t;
  }

  function crc32(bytes) {
    var t = crcTable(), c = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) c = t[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function utf8Bytes(str) {
    if (window.TextEncoder) return new TextEncoder().encode(str);
    var esc = unescape(encodeURIComponent(str));
    var out = new Uint8Array(esc.length);
    for (var i = 0; i < esc.length; i++) out[i] = esc.charCodeAt(i);
    return out;
  }

  function utf8Text(bytes) {
    if (window.TextDecoder) return new TextDecoder("utf-8").decode(bytes);
    var s = "";
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return decodeURIComponent(escape(s));
  }

  function base64(bytes) {
    var bin = "", step = 0x8000;
    for (var i = 0; i < bytes.length; i += step) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
    }
    return btoa(bin);
  }

  function mimeOf(name) {
    var m = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif",
      webp: "image/webp", svg: "image/svg+xml", mp3: "audio/mpeg", m4a: "audio/mp4",
      ogg: "audio/ogg", wav: "audio/wav", glb: "model/gltf-binary", mp4: "video/mp4",
      webm: "video/webm", json: "application/json", txt: "text/plain" };
    var ext = (name.split(".").pop() || "").toLowerCase();
    return m[ext] || "application/octet-stream";
  }

  function dosTime(d) {
    return ((d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2)) & 0xFFFF;
  }

  function dosDate(d) {
    return (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;
  }

  /* files: [{name, bytes}] -> Blob */
  function zipWrite(files) {
    var parts = [], central = [], offset = 0;
    var now = new Date();
    var time = dosTime(now), date = dosDate(now);
    files.forEach(function (f) {
      var nameBytes = utf8Bytes(f.name);
      var crc = crc32(f.bytes);
      var head = new Uint8Array(30 + nameBytes.length);
      var hv = new DataView(head.buffer);
      hv.setUint32(0, 0x04034b50, true);
      hv.setUint16(4, 20, true);
      hv.setUint16(6, 0x0800, true);
      hv.setUint16(8, 0, true);
      hv.setUint16(10, time, true);
      hv.setUint16(12, date, true);
      hv.setUint32(14, crc, true);
      hv.setUint32(18, f.bytes.length, true);
      hv.setUint32(22, f.bytes.length, true);
      hv.setUint16(26, nameBytes.length, true);
      head.set(nameBytes, 30);
      parts.push(head, f.bytes);

      var cd = new Uint8Array(46 + nameBytes.length);
      var cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, time, true);
      cv.setUint16(14, date, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, f.bytes.length, true);
      cv.setUint32(24, f.bytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      central.push(cd);
      offset += head.length + f.bytes.length;
    });
    var cdSize = central.reduce(function (n, c) { return n + c.length; }, 0);
    var eocd = new Uint8Array(22);
    var ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [eocd]), { type: "application/zip" });
  }

  /* ArrayBuffer -> [{name, method, dataStart, compSize}] */
  function zipEntries(ab) {
    var dv = new DataView(ab);
    var eocd = -1;
    for (var i = dv.byteLength - 22; i >= 0 && i > dv.byteLength - 66000; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("不是有效的 ZIP 文件");
    var count = dv.getUint16(eocd + 10, true);
    var p = dv.getUint32(eocd + 16, true);
    var out = [];
    for (var n = 0; n < count; n++) {
      if (dv.getUint32(p, true) !== 0x02014b50) throw new Error("ZIP 中央目录损坏");
      var method = dv.getUint16(p + 10, true);
      var compSize = dv.getUint32(p + 20, true);
      var nameLen = dv.getUint16(p + 28, true);
      var extraLen = dv.getUint16(p + 30, true);
      var commentLen = dv.getUint16(p + 32, true);
      var local = dv.getUint32(p + 42, true);
      var name = utf8Text(new Uint8Array(ab, p + 46, nameLen));
      var dataStart = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
      out.push({ name: name, method: method, dataStart: dataStart, compSize: compSize });
      p += 46 + nameLen + extraLen + commentLen;
    }
    return out;
  }

  function inflateRaw(bytes) {
    if (!window.DecompressionStream) return Promise.reject(new Error("浏览器不支持解压压缩过的 ZIP"));
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Response(stream).arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }

  function zipReadFile(ab) {
    var entries = zipEntries(ab);
    var chain = Promise.resolve();
    var files = [];
    entries.forEach(function (e) {
      chain = chain.then(function () {
        if (e.name.charAt(e.name.length - 1) === "/") return;
        var raw = new Uint8Array(ab, e.dataStart, e.compSize);
        var step = e.method === 0 ? Promise.resolve(raw) : inflateRaw(raw);
        return step.then(function (bytes) { files.push({ name: e.name, bytes: bytes }); });
      });
    });
    return chain.then(function () { return files; });
  }

  /* every media file a post points at */
  function collectMediaUrls(store) {
    var urls = {};
    function add(u) { if (typeof u === "string" && u) urls[u] = true; }
    (store.posts || []).forEach(function (p) {
      add(p.coverUrl);
      (p.assets || []).forEach(function (a) { add(a.url); add(a.coverUrl); });
      if (p.author) add(p.author.avatar);
    });
    Object.keys(store.emojis || {}).forEach(function (k) { add(store.emojis[k]); });
    return Object.keys(urls);
  }

  function fetchBytes(url) {
    return fetch(url, { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.arrayBuffer();
    }).then(function (b) { return new Uint8Array(b); });
  }

  function downloadBlob(name, blob) {
    var url = URL.createObjectURL(blob);
    var a = el("a", { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  }

  /* let the user point at the site folder so file:// exports can pack the media */
  function pickDirectory() {
    return new Promise(function (resolve) {
      var inp = el("input", { type: "file", webkitdirectory: "", directory: "" });
      inp.addEventListener("change", function () {
        var files = Array.prototype.slice.call(inp.files || []);
        document.body.removeChild(inp);
        resolve(files);
      });
      document.body.appendChild(inp);
      inp.click();
    });
  }

  function exportZip() {
    var store = api.store();
    var data = { categories: store.categories || [], emojis: store.emojis || {}, posts: store.posts || [] };
    var files = [{ name: "dataset.json", bytes: utf8Bytes(JSON.stringify(data, null, 2)) }];
    var missing = [];
    var chain = Promise.resolve();
    collectMediaUrls(store).forEach(function (u) {
      chain = chain.then(function () {
        if (u.indexOf("data:") === 0) return;                       // already inside dataset.json
        if (/^[a-z]+:\/\//i.test(u)) return;                       // external link, not ours to pack
        var rel = u.replace(/\\/g, "/").replace(/^\.\//, "");
        if (rel.charAt(0) === "/" || rel.split("/").indexOf("..") >= 0) return;
        return fetchBytes(rel).then(function (b) {
          files.push({ name: rel, bytes: b });
        }).catch(function () { missing.push(rel); });
      });
    });
    return chain.then(function () {
      if (!missing.length) {
        downloadBlob("rd-channel-data.zip", zipWrite(files));
        toast("已导出 " + (files.length - 1) + " 个媒体文件");
        return;
      }
      var ask = window.location.protocol === "file:" && window.confirm(
        "有 " + missing.length + " 个媒体文件没能读取（file:// 模式无法直接读取本地文件）。\n" +
        "是否选择站点的 docs 目录，把这些媒体一起打包进 ZIP？");
      if (!ask) {
        downloadBlob("rd-channel-data.zip", zipWrite(files));
        toast("已导出，但有 " + missing.length + " 个媒体文件未包含");
        return;
      }
      return pickDirectory().then(function (list) {
        var map = {};
        (list || []).forEach(function (f) {
          map[(f.webkitRelativePath || f.name).replace(/\\/g, "/")] = f;
        });
        var chain2 = Promise.resolve();
        missing.forEach(function (rel) {
          chain2 = chain2.then(function () {
            var hit = null;
            Object.keys(map).forEach(function (k) {
              if (!hit && (k === rel || k.slice(-rel.length - 1) === "/" + rel)) hit = map[k];
            });
            if (!hit) return;
            return hit.arrayBuffer().then(function (ab) {
              files.push({ name: rel, bytes: new Uint8Array(ab) });
            });
          });
        });
        return chain2.then(function () {
          downloadBlob("rd-channel-data.zip", zipWrite(files));
          toast("已导出 " + (files.length - 1) + " 个媒体文件");
        });
      });
    });
  }

  function inlineMedia(store, map) {
    function fix(u) { return (typeof u === "string" && map[u]) ? map[u] : u; }
    (store.posts || []).forEach(function (p) {
      p.coverUrl = fix(p.coverUrl);
      (p.assets || []).forEach(function (a) { a.url = fix(a.url); a.coverUrl = fix(a.coverUrl); });
      if (p.author) p.author.avatar = fix(p.author.avatar);
    });
    Object.keys(store.emojis || {}).forEach(function (k) { store.emojis[k] = fix(store.emojis[k]); });
    return store;
  }

  function importZipFile(file) {
    toast("正在读取压缩包…");
    return file.arrayBuffer().then(function (ab) {
      return zipReadFile(ab).then(function (files) {
        var dataset = null;
        var media = [];
        files.forEach(function (f) {
          if (f.name === "dataset.json") {
            try { dataset = JSON.parse(utf8Text(f.bytes)); } catch (e) { dataset = null; }
          } else {
            media.push(f);
          }
        });
        if (!dataset) throw new Error("压缩包里没有 dataset.json");

        /* write the media back into the site when the local server is running */
        var toServer = fetch("/__upload", {
          method: "POST",
          headers: { "Content-Type": "application/zip" },
          body: file
        }).then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        });

        return toServer.then(function () {
          return { server: true, dataset: dataset, media: media };
        }, function () {
          return { server: false, dataset: dataset, media: media };
        });
      });
    }).then(function (res) {
      var cur = api.store();
      function buildStore(inline) {
        var s = {
          profile: cur.profile || { nickname: "罗德岛干员", uid: "local-uid" },
          categories: JSON.parse(JSON.stringify(res.dataset.categories || [])),
          emojis: JSON.parse(JSON.stringify(res.dataset.emojis || {})),
          posts: JSON.parse(JSON.stringify(res.dataset.posts || []))
        };
        if (!inline) return s;
        /* no server: inline the media so the posts still show up offline */
        var map = {};
        res.media.forEach(function (m) {
          map[m.name] = "data:" + mimeOf(m.name) + ";base64," + base64(m.bytes);
        });
        return inlineMedia(s, map);
      }
      if (!res.server && res.media.length) {
        if (api.setStore(buildStore(true))) {
          persist("已导入（媒体已内嵌到本地数据）");
          return;
        }
        /* too big for localStorage - keep the original paths instead */
        if (api.setStore(buildStore(false))) {
          persist("已导入（媒体超出本地存储，已保留原路径）");
          return;
        }
        toast("导入失败：本地存储空间不足，请用 tools/serve.py 启动后再导入");
        return;
      }
      if (!api.setStore(buildStore(false))) {
        toast("导入失败：本地存储空间不足");
        return;
      }
      persist(res.server ? "已导入并写入站点目录" : "已导入");
    });
  }

  /* ================= 免责声明（首次启动） ================= */
  var DISCLAIMER_KEY = "rd-channel-disclaimer-v1";
  var DISCLAIMER_URL = "https://ak-webview.hypergryph.com/page/communication-channel";

  function showDisclaimer() {
    if (document.getElementById("rd-dc-mask")) return;
    /* only on the first launch - the acknowledgement is remembered locally */
    try { if (window.localStorage.getItem(DISCLAIMER_KEY)) return; } catch (e) {}
    var mask = null;
    var ok = el("button", { "class": "rd-btn primary", onclick: function () {
      try { window.localStorage.setItem(DISCLAIMER_KEY, "1"); } catch (e) {}
      if (mask && mask.parentNode) mask.parentNode.removeChild(mask);
    } }, ["我已知晓，继续浏览"]);
    mask = el("div", { id: "rd-dc-mask" }, [
      el("div", { id: "rd-dc-card" }, [
        el("div", { id: "rd-dc-title" }, ["免责声明"]),
        el("div", { id: "rd-dc-body" }, [
          el("p", null, ["本页面所有内容获取自鹰角网络旗下《明日方舟》公开网页（",
            el("a", { href: DISCLAIMER_URL, target: "_blank", rel: "noreferrer noopener" }, [DISCLAIMER_URL]),
            "），仅供粉丝个人娱乐使用，本仓库不拥有任何相关权利，不得用于任何不当用途。"]),
          el("p", null, ["个人添加的所有内容仅储存在您的浏览器本地，请注意自行保留、导出重要数据。"]),
          el("p", null, ["【原生】模式下会加载游戏内数据，该数据仅作示例，并非实时更新，可能存在错误或过时。"])
        ]),
        el("div", { id: "rd-dc-foot" }, [ok])
      ])
    ]);
    document.body.appendChild(mask);
  }

  /* ================= 背景音乐开关 =================
     The official frontend reads its music volume from WVSDK.ENV.volume every time
     it re-syncs (focus / visibility change), so bgmVolume=0 is the very switch the
     app itself understands - no patching of the official bundle needed. */
  var MUSIC_KEY = "rd-channel-music-v1";
  var audioEls = [];

  function musicOn() {
    try { return window.localStorage.getItem(MUSIC_KEY) !== "off"; } catch (e) { return true; }
  }

  function isBgmEl(node) {
    var s = (node && (node.currentSrc || node.getAttribute("src") || node.src)) || "";
    return /bgm/i.test(s);
  }

  function envVolume() {
    var sdk = window.WVSDK = window.WVSDK || {};
    var env = sdk.ENV = sdk.ENV || {};
    return env.volume = env.volume || {};
  }

  function applyMusic(syncApp) {
    var v = envVolume();
    if (!v.__rdSaved) v.__rdSaved = { bgm: v.bgmVolume, music: v.musicVolume };
    if (musicOn()) {
      if (v.__rdSaved.bgm === undefined) delete v.bgmVolume; else v.bgmVolume = v.__rdSaved.bgm;
      if (v.__rdSaved.music === undefined) delete v.musicVolume; else v.musicVolume = v.__rdSaved.music;
    } else {
      v.bgmVolume = 0;
    }
    if (!syncApp) return;
    /* let the official frontend re-read the volumes right away */
    try { window.dispatchEvent(new Event("focus")); } catch (e) {}
    for (var i = 0; i < audioEls.length; i++) {
      if (!isBgmEl(audioEls[i])) continue;
      try { if (!musicOn()) audioEls[i].volume = 0; } catch (e) {}
    }
  }

  function setMusic(on) {
    try { window.localStorage.setItem(MUSIC_KEY, on ? "on" : "off"); } catch (e) {}
    applyMusic(true);
    updateMusicBtn();
    toast(on ? "背景音乐已开启" : "背景音乐已关闭");
  }

  function updateMusicBtn() {
    var b = document.getElementById("rd-music-toggle");
    if (!b) return;
    b.className = musicOn() ? "" : "off";
    b.title = musicOn() ? "关闭背景音乐" : "开启背景音乐";
    b.setAttribute("aria-label", b.title);
  }

  function speakerIcon() {
    var NS = "http://www.w3.org/2000/svg";
    function node(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }
    var svg = node("svg", { "viewBox": "0 0 24 24", "width": "18", "height": "18", "aria-hidden": "true" });
    svg.appendChild(node("path", { "d": "M4 9.2v5.6h3.4L12 18.8V5.2L7.4 9.2H4z", "fill": "currentColor" }));
    [["M15.2 9.4a4 4 0 0 1 0 5.2"], ["M17.8 6.9a7.6 7.6 0 0 1 0 10.2"]].forEach(function (d) {
      svg.appendChild(node("path", { "class": "rd-wave", "d": d[0], "fill": "none", "stroke": "currentColor", "stroke-width": "1.7", "stroke-linecap": "round" }));
    });
    svg.appendChild(node("path", { "class": "rd-slash", "d": "M4 4l16 16", "fill": "none", "stroke": "currentColor", "stroke-width": "1.9", "stroke-linecap": "round" }));
    return svg;
  }

  /* keep track of the media elements the official frontend creates and make sure
     the background music really stays silent while the switch is off */
  (function () {
    var origCreate = document.createElement.bind(document);
    document.createElement = function (tag) {
      var node = origCreate(tag);
      if (String(tag).toLowerCase() === "audio") audioEls.push(node);
      return node;
    };
    if (window.Audio) {
      var OrigAudio = window.Audio;
      var PatchedAudio = function (src) {
        var node = new OrigAudio(src);
        audioEls.push(node);
        return node;
      };
      PatchedAudio.prototype = OrigAudio.prototype;
      window.Audio = PatchedAudio;
    }
    var proto = window.HTMLMediaElement && window.HTMLMediaElement.prototype;
    var desc = proto && Object.getOwnPropertyDescriptor(proto, "volume");
    if (desc && desc.configurable) {
      Object.defineProperty(proto, "volume", {
        configurable: true,
        enumerable: desc.enumerable,
        get: function () { return desc.get.call(this); },
        set: function (v) {
          if (!musicOn() && isBgmEl(this)) { desc.set.call(this, 0); return; }
          desc.set.call(this, v);
        }
      });
    }
  })();

  /* ================= 闲置自动隐藏 ================= */
  var IDLE_HIDE_MS = 2000;
  var idleTimer = null;
  var lastWake = 0;
  var rootEl = null;
  var fabsEl = null;

  function setIdle(on) {
    if (fabsEl) fabsEl.classList.toggle("rd-hide", on);
  }

  function wake() {
    var now = Date.now();
    if (now - lastWake < 250) return;
    lastWake = now;
    if (!rootEl) return;
    setIdle(false);
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      if (!state.open) setIdle(true);
    }, IDLE_HIDE_MS);
  }

  function bindIdle() {
    ["mousemove", "mousedown", "mouseup", "keydown", "keyup", "touchstart", "touchmove", "wheel"].forEach(function (name) {
      window.addEventListener(name, wake, { passive: true });
    });
    wake();
  }

  /* A click outside the editor card (the toggle button excluded) hides it. */
  function bindOutsideClose(panel, toggle) {
    document.addEventListener("pointerdown", function (e) {
      if (!state.open) return;
      var form = document.getElementById("rd-ed-mask");
      if (form && form.className === "open") return; /* the post form sits on top of the card */
      if (panel.contains(e.target) || toggle.contains(e.target)) return;
      setPanelOpen(false);
    }, true);
  }

  function mount() {
    if (document.getElementById("rd-ed-root")) return;
    var style = el("style", { id: STYLE_ID });
    style.textContent = CSS;
    document.head.appendChild(style);

    var panel = el("div", { id: "rd-ed-panel", "class": "rd-fade rd-hide" }, [
      el("div", { id: "rd-ed-head" }, [el("b", null, ["编辑动态频道"])]),
      el("div", { id: "rd-ed-tabs" }, [
        tabBtn("posts", "帖子"), tabBtn("account", "账号"), tabBtn("cats", "分类"), tabBtn("data", "数据")
      ]),
      el("div", { id: "rd-ed-body" }),
      el("div", { id: "rd-ed-foot" }, [
        btn("新增帖子", function () { openForm(null); }, "primary")
      ])
    ]);
    var musicBtn = el("button", { id: "rd-music-toggle", title: "背景音乐开关", "aria-label": "背景音乐开关", onclick: function () {
      setMusic(!musicOn());
    } }, [speakerIcon()]);
    var toggle = el("button", { id: "rd-ed-toggle", onclick: function () {
      setPanelOpen(!state.open);
      wake();
    } }, ["编辑"]);
    fabsEl = el("div", { id: "rd-ed-fabs", "class": "rd-fade" }, [musicBtn, toggle]);
    rootEl = el("div", { id: "rd-ed-root" }, [panel, fabsEl]);
    document.body.appendChild(rootEl);
    bindOutsideClose(panel, toggle);
    var mask = el("div", { id: "rd-ed-mask" });
    mask.addEventListener("click", function (e) {
      if (e.target.id === "rd-ed-mask") e.target.className = "";
    });
    document.body.appendChild(mask);

    updateMusicBtn();
    applyMusic(false);
    bindIdle();
    showDisclaimer();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

