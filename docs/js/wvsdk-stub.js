/* Local stand-in for the game's native bridge (WVSDK / Qt WebChannel).
   The official page only loads inside the game client; this stub makes it believe
   it is running on the Windows client so the UI can run standalone in a browser. */
(function () {
  if (!window.WVSDK) {
    window.WVSDK = { ENV: {}, callback: {}, API: {}, platform: "Qt" };
  }

  function respond(payload) {
    var cb = payload && payload.callback;
    if (!cb || typeof cb !== "string") return;
    var m = /^window\.WVSDK\.callback\.(.+)$/.exec(cb);
    if (!m) return;
    var id = m[1];
    setTimeout(function () {
      var fn = window.WVSDK.callback && window.WVSDK.callback[id];
      if (typeof fn === "function") {
        delete window.WVSDK.callback[id];
        try { fn("{}"); } catch (e) { console.warn("[bridge stub] callback error", e); }
      }
    }, 0);
  }

  function postMessage(raw) {
    var payload;
    try { payload = JSON.parse(raw); } catch (e) { return; }
    if (window.__RD_BRIDGE_LOG__) console.info("[bridge-stub] postMessage type=" + payload.type);
    if (window.__RD_BRIDGE_LOG__) {
      console.debug("[bridge]", payload.type, payload.data);
    }
    if (payload.type === "close") {
      window.__RD_CHANNEL_CLOSED__ = true;
    }
    respond(payload);
  }

  window.qt = window.qt || {};
  window.qt.webChannelTransport = {
    send: function (raw) { postMessage(raw); },
    onmessage: null
  };

  window.QWebChannel = function (transport, onReady) {
    if (window.__RD_BRIDGE_LOG__) console.info("[bridge-stub] QWebChannel constructed");
    var bridge = { postMessage: function (raw) { postMessage(raw); } };
    setTimeout(function () {
      try { onReady({ objects: { __JSBridge__: bridge } }); } catch (e) { console.warn(e); }
    }, 0);
  };
})();
