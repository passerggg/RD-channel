/* Stand-in for qrc:///qtwebchannel/qwebchannel.js.
   The game ships this Qt WebChannel script inside the client; in a browser we load this
   file instead so the SDK enables its bridge. The actual transport object is provided
   by js/wvsdk-stub.js. */
(function () {
  if (!window.qt) {
    window.qt = { webChannelTransport: { send: function () {}, onmessage: null } };
  }
  if (typeof window.QWebChannel !== "function") {
    window.QWebChannel = function (transport, onReady) {
      var bridge = { postMessage: function (raw) { if (transport && transport.send) transport.send(raw); } };
      setTimeout(function () { onReady({ objects: { __JSBridge__: bridge } }); }, 0);
    };
  }
})();
