/* file:// compatibility layer for the Rhodes Island Communication Channel page.

   The page is a static site: it works over http(s) (GitHub Pages) and, with this
   shim, also when index.html is opened straight from disk (file://).

   Two things break under file://, both because a file:// document has an opaque
   origin ("null") and therefore cannot use CORS:

   1. <audio crossorigin="anonymous"> - the official bundle sets crossOrigin on
      every media element (background music, music posts). A CORS-mode media load
      from a file:// page is refused by Chrome (media error 4), so the music never
      plays. Dropping the attribute makes the browser read the local file directly.

   2. fetch("...398cd88aae146de5.glb") - the 3D background model is loaded with
      fetch() through three.js. Every fetch() to a file:// URL is blocked
      ("Cross origin requests are only supported for protocol schemes: http,
      https, ..."), so the background never settles and the page falls back to the
      "network error / code 1004" screen. The model is therefore inlined as base64
      (js/embedded-files.js, written by tools/embed_assets.py) and handed to the
      app as a synthetic Response, which needs no network access at all.

   Both patches are inert over http(s): the file returns immediately. */
(function () {
  "use strict";

  if (window.location.protocol !== "file:") return;

  var DEBUG = !!window.__RD_FILE_DEBUG__;
  function log() {
    if (DEBUG) console.info.apply(console, ["[file-mode]"].concat(Array.prototype.slice.call(arguments)));
  }

  /* ---------- 1. media elements must not use CORS mode ---------- */
  try {
    var proto = window.HTMLMediaElement && window.HTMLMediaElement.prototype;
    var desc = proto && Object.getOwnPropertyDescriptor(proto, "crossOrigin");
    if (desc && desc.configurable) {
      Object.defineProperty(proto, "crossOrigin", {
        configurable: true,
        enumerable: desc.enumerable,
        get: function () { return null; },
        set: function () {
          /* ignored on purpose: CORS mode can never succeed from file:// */
          if (DEBUG) log("ignored crossOrigin on media element");
        }
      });
      log("media crossOrigin neutralised");
    }
  } catch (e) {
    console.warn("[file-mode] could not patch media crossOrigin", e);
  }

  /* ---------- 2. fetch() of embedded binary assets ---------- */
  var EMBED_FILE = "js/embedded-files.js";
  var embedded = null;
  var loading = null;

  function loadEmbedded() {
    if (embedded) return Promise.resolve(embedded);
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = EMBED_FILE;
      s.onload = function () {
        embedded = window.__RD_EMBEDDED_FILES__ || {};
        resolve(embedded);
      };
      s.onerror = function () { reject(new Error("cannot load " + EMBED_FILE)); };
      (document.head || document.documentElement).appendChild(s);
    }).catch(function (e) {
      loading = null;
      throw e;
    });
    return loading;
  }

  function decodeBase64(b64) {
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function absolute(url) {
    try { return new URL(url, document.baseURI).href; } catch (e) { return String(url); }
  }

  function fileName(url) {
    var path = String(url).split("?")[0].split("#")[0];
    var parts = path.split("/");
    return parts[parts.length - 1];
  }

  function isLocalFile(url) {
    return /^file:/i.test(absolute(url));
  }

  function findEntry(map, name) {
    return (map || {})[name] || null;
  }

  var nativeFetch = window.fetch ? window.fetch.bind(window) : null;

  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";

    if (isLocalFile(url)) {
      var name = fileName(url);
      log("serving embedded asset", name);
      return loadEmbedded().then(function (map) {
        var item = findEntry(map, name);
        if (!item) {
          throw new TypeError(
            "file:// mode cannot read local files over the network: " + name +
            " (binary assets have to be inlined - see tools/embed_assets.py)");
        }
        var bytes = decodeBase64(item.b64);
        return new Response(bytes, {
          status: 200,
          statusText: "OK",
          headers: {
            "Content-Type": item.type || "application/octet-stream",
            "Content-Length": String(bytes.byteLength)
          }
        });
      });
    }

    if (!nativeFetch) return Promise.reject(new TypeError("fetch is not available"));
    return nativeFetch(input, init);
  };

  log("file:// mode active");
})();
