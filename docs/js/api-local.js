/* Local API layer for the Rhodes Island Communication Channel page.
   The official bundle talks to https://ak-webview.hypergryph.com/sub-server/communication-channel
   through axios (XHR). This file intercepts those requests and answers them from a local
   store (localStorage, seeded from data/dataset.js), so the page runs with no backend.
   The same store is what the editor panel writes to. */
(function () {
  "use strict";

  var STORE_KEY = "rd-channel-store-v1";
  var API_MARK = "/sub-server/communication-channel/api/";

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  /* A first visit starts in the pure mode with this one sample post: a plain text post,
     no images and no avatar, everything else at the editor's default values.
     It is not a seed (seed: false), so it stays visible in the pure mode, and it lives
     here instead of data/dataset.js so that updating the official dataset keeps it. */
  var DEMO_POST_ID = "DemoTerminalPost001";

  /* The sample post's text cover, pinned to this exact file on purpose (it happens to be
     the first entry of data/text-covers.js today) - not resolved from that manifest at
     runtime, so regenerating the manifest never changes the sample post's cover.
     A text post's card draws its background from coverUrl (coverParams.backgroundUrl is
     only used for the detail/transition layers), so both carry the same image. */
  var DEMO_COVER =
    "assets/media/text-cover/8b5c9e562923b8d221eed73eb67f6124ec94d70edbefc864ad24d481d5699375.png";
  /* the image's own aspect ratio, 1229x844 */
  var DEMO_ASPECT = 1229 / 844;

  function demoPost() {
    return {
      id: DEMO_POST_ID,
      type: "text",
      title: "Somewhere...\n某个角落里...",
      content: ":1xNn::1xNn::1xNn:这里，怎么有一台终端？",
      coverUrl: DEMO_COVER,
      coverAspectRatio: DEMO_ASPECT,
      coverParams: {
        type: "text",
        coordinateText: "",
        backgroundUrl: DEMO_COVER,
        gradientColor: "#23c7c9",
        textColor: "#ffffff",
        fontSize: 40,
        maskRange: 94,
        maskOpacity: 100,
        backgroundBlur: 0
      },
      assets: [],
      author: { name: "博士", avatar: "" },
      displayParams: { authorNameColor: null, detailAuthorNameColor: null },
      likedBy: [],
      categories: [],
      isFavorited: false,
      isNew: false,
      seed: false
    };
  }

  function defaultData() {
    var d = window.__RD_CHANNEL_DATA__ || { categories: [], emojis: {}, posts: [] };
    var posts = clone(d.posts || []).map(function (p) { p.seed = true; return p; });
    var hasDemo = posts.some(function (p) { return String(p.id) === DEMO_POST_ID; });
    if (!hasDemo) posts.unshift(demoPost());
    return {
      mode: "pure",
      profile: { nickname: "罗德岛干员", uid: "local-uid" },
      categories: clone(d.categories || []),
      emojis: clone(d.emojis || {}),
      posts: posts
    };
  }

  var store = null;

  // posts that come from the bundled official dataset are marked as "seed";
  // posts the user created (or edited) are not, so the pure mode can hide them
  function markSeeds(target) {
    var ids = {};
    var seed = (window.__RD_CHANNEL_DATA__ || {}).posts || [];
    for (var i = 0; i < seed.length; i++) ids[String(seed[i].id)] = true;
    (target.posts || []).forEach(function (p) {
      if (p.seed === undefined) p.seed = !!ids[String(p.id)];
    });
    return target;
  }

  /* A store saved before the sample post had a cover keeps its coverless copy forever,
     because the sample post is user data once stored. Fill the cover in when both cover
     fields are still empty, so the fix shows up without clearing the browser data -
     a cover that is already set (or was deliberately cleared after being set) is left
     alone, since only the completely blank case is upgraded. */
  function upgradeDemoPost(target) {
    (target.posts || []).forEach(function (p) {
      if (String(p.id) !== DEMO_POST_ID) return;
      var cp = p.coverParams || {};
      if (p.coverUrl || cp.backgroundUrl) return;
      p.coverUrl = DEMO_COVER;
      p.coverAspectRatio = DEMO_ASPECT;
      p.coverParams = cp;
      cp.type = cp.type || "text";
      cp.coordinateText = cp.coordinateText || "";
      cp.backgroundUrl = DEMO_COVER;
      if (cp.gradientColor == null) cp.gradientColor = "#23c7c9";
      if (cp.textColor == null) cp.textColor = "#ffffff";
      if (cp.fontSize == null) cp.fontSize = 40;
      if (cp.maskRange == null) cp.maskRange = 94;
      if (cp.maskOpacity == null) cp.maskOpacity = 100;
      if (cp.backgroundBlur == null) cp.backgroundBlur = 0;
    });
    return target;
  }

  function load() {
    if (store) return store;
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.posts)) {
          if (!parsed.mode) parsed.mode = "pure";
          markSeeds(parsed);
          upgradeDemoPost(parsed);
          store = parsed;
          return store;
        }
      }
    } catch (e) { console.warn("[rd-channel] store read failed", e); }
    store = defaultData();
    return store;
  }

  function save() {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(load()));
      return true;
    } catch (e) {
      console.warn("[rd-channel] store write failed", e);
      window.__RD_CHANNEL_STORE_ERROR__ = e;
      return false;
    }
  }

  function reset() {
    store = defaultData();
    try { window.localStorage.removeItem(STORE_KEY); } catch (e) {}
    return store;
  }

  function envelope(data) { return { code: 0, msg: "", data: data }; }

  function findPost(id) {
    var posts = load().posts;
    for (var i = 0; i < posts.length; i++) { if (String(posts[i].id) === String(id)) return posts[i]; }
    return null;
  }

  function listPosts(query) {
    var s = load();
    var category = query.category || "all";
    var limit = Math.max(1, Math.min(50, parseInt(query.limit, 10) || 20));
    var pure = s.mode === "pure";
    var posts = s.posts.filter(function (p) {
      if (pure && p.seed) return false;
      if (category === "all") return true;
      if (category === "favorites") return !!p.isFavorited;
      return (p.categories || []).some(function (c) { return String(c) === String(category); });
    });
    var start = 0;
    if (query.cursor) {
      for (var i = 0; i < posts.length; i++) {
        if (String(posts[i].id) === String(query.cursor)) { start = i + 1; break; }
      }
    }
    var page = posts.slice(start, start + limit);
    var hasMore = start + limit < posts.length;
    return {
      posts: clone(page),
      nextCursor: hasMore && page.length ? page[page.length - 1].id : null,
      hasMore: hasMore
    };
  }

  var LOG = [];
  function route(method, url, body) {
    var res = routeInner(method, url, body);
    try { LOG.push({ method: method, url: String(url).slice(0, 160), status: res.status }); } catch (e) {}
    return res;
  }
  function routeInner(method, url, body) {
    var u = new URL(url, window.location.href);
    var path = u.pathname;
    var i = path.indexOf("/api/");
    var sub = i >= 0 ? path.slice(i) : path;
    var q = {};
    u.searchParams.forEach(function (v, k) { q[k] = v; });
    var data = null;
    if (body) { try { data = JSON.parse(body); } catch (e) { data = null; } }

    if (sub === "/api/auth/token") {
      var s = load();
      return { status: 200, body: envelope({
        accessToken: "local-access-token",
        expiresIn: 86400,
        uid: s.profile.uid,
        nickname: s.profile.nickname
      }) };
    }
    if (sub === "/api/categories") {
      return { status: 200, body: envelope({ categories: clone(load().categories) }), headers: { etag: "local-categories" } };
    }
    if (sub === "/api/emojis") {
      return { status: 200, body: envelope({ emojis: clone(load().emojis) }), headers: { etag: "local-emojis" } };
    }
    if (sub === "/api/posts" && method === "GET") {
      return { status: 200, body: envelope(listPosts(q)), headers: { etag: "local-posts" } };
    }
    if (sub === "/api/posts/mark-read") {
      return { status: 200, body: envelope({}) };
    }
    var fav = /^\/api\/posts\/([^/]+)\/favorite$/.exec(sub);
    if (fav) {
      var post = findPost(decodeURIComponent(fav[1]));
      if (!post) {
        return { status: 404, body: { code: 404, msg: "post not found: " + fav[1], data: null } };
      }
      var on = method !== "DELETE";
      post.isFavorited = on;
      save();
      /* The official frontend compares response.favorited with the state it asked
         for and rolls its optimistic update back when they differ - that was the
         reason a like vanished right after clicking. The flag itself lives in
         localStorage, so no server is involved. */
      return { status: 200, body: envelope({
        favorited: on,
        isFavorited: on,
        postId: post.id,
        likeCount: (post.likedBy || []).length + (on ? 1 : 0),
        collectCount: on ? 1 : 0
      }) };
    }
    return { status: 404, body: { code: 404, msg: "not found: " + sub, data: null } };
  }

  /* ---------- fake XHR ---------- */
  function FakeXHR() {
    this.readyState = 0;
    this.status = 0;
    this.statusText = "";
    this.responseType = "";
    this.response = null;
    this.responseText = "";
    this.responseURL = "";
    this.timeout = 0;
    this.withCredentials = false;
    this.upload = { onprogress: null };
    this.onreadystatechange = null;
    this.onload = null;
    this.onerror = null;
    this.ontimeout = null;
    this.onabort = null;
    this._reqHeaders = {};
    this._resHeaders = {};
    this._aborted = false;
  }
  FakeXHR.prototype.open = function (method, url) {
    this._method = String(method || "GET").toUpperCase();
    this._url = url;
    this.readyState = 1;
  };
  FakeXHR.prototype.setRequestHeader = function (k, v) { this._reqHeaders[k] = v; };
  FakeXHR.prototype.overrideMimeType = function () {};
  FakeXHR.prototype.getAllResponseHeaders = function () {
    return Object.keys(this._resHeaders).map(function (k) { return k + ": " + this._resHeaders[k]; }, this).join("\r\n");
  };
  FakeXHR.prototype.getResponseHeader = function (k) {
    return this._resHeaders[String(k).toLowerCase()] || null;
  };
  FakeXHR.prototype.abort = function () { this._aborted = true; };
  FakeXHR.prototype.addEventListener = function () {};
  FakeXHR.prototype.removeEventListener = function () {};
  FakeXHR.prototype.send = function (body) {
    var self = this;
    setTimeout(function () {
      if (self._aborted) return;
      var res;
      try { res = route(self._method, self._url, body); }
      catch (e) {
        self.status = 500; self.statusText = "error"; self.readyState = 4;
        self.responseText = String(e && e.message || e); self.response = self.responseText;
        fire(self, "error");
        return;
      }
      self.status = res.status;
      self.statusText = res.status === 200 ? "OK" : "Error";
      self._resHeaders = res.headers || {};
      var text = JSON.stringify(res.body);
      self.responseText = text;
      self.response = self.responseType === "json" ? res.body : text;
      self.readyState = 4;
      fire(self, "readystatechange");
      fire(self, "load");
      fire(self, "loadend");
    }, 0);
  };

  function fire(xhr, type) {
    var h = xhr["on" + type];
    if (typeof h === "function") {
      try { h.call(xhr, { type: type, target: xhr }); } catch (e) { console.error(e); }
    }
  }

  /* ---------- smart XHR: local API -> fake, everything else -> real ---------- */
  var RealXHR = window.XMLHttpRequest;
  var FORWARD = ["readyState", "status", "statusText", "response", "responseText", "responseType",
    "responseURL", "timeout", "withCredentials", "upload", "onreadystatechange", "onload", "onerror",
    "ontimeout", "onabort", "onloadstart", "onloadend", "onprogress"];

  function SmartXHR() {
    this._real = new RealXHR();
    this._fake = null;
  }
  SmartXHR.prototype._t = function () { return this._fake || this._real; };
  SmartXHR.prototype.open = function (method, url, async) {
    if (typeof url === "string" && url.indexOf(API_MARK) >= 0) {
      this._fake = new FakeXHR();
      this._fake.open(method, url);
      return;
    }
    this._real.open(method, url, async !== false);
  };
  ["send", "abort", "setRequestHeader", "getAllResponseHeaders", "getResponseHeader",
   "overrideMimeType", "addEventListener", "removeEventListener"].forEach(function (name) {
    SmartXHR.prototype[name] = function () {
      var t = this._t();
      return t[name].apply(t, arguments);
    };
  });
  FORWARD.forEach(function (name) {
    Object.defineProperty(SmartXHR.prototype, name, {
      get: function () { return this._t()[name]; },
      set: function (v) {
        if (window.__RD_XHR_DEBUG__ && (name === "onreadystatechange" || name === "responseType")) {
          console.info("[xhr-set] " + name + " -> " + (typeof v) + " target=" + (this._fake ? "fake" : "real"));
        }
        this._t()[name] = v;
      },
      configurable: true
    });
  });
  window.XMLHttpRequest = SmartXHR;

  window.__RD_CHANNEL_API__ = {
    store: load,
    save: save,
    reset: reset,
    setStore: function (next) { store = next; if (!store.mode) store.mode = "pure"; markSeeds(store); return save(); },
    getMode: function () { return load().mode || "pure"; },
    DEMO_POST_ID: DEMO_POST_ID,
    demoPost: demoPost,
    setMode: function (m) { load().mode = (m === "pure" ? "pure" : "native"); return save(); },
    STORE_KEY: STORE_KEY,
    log: LOG
  };
})();
