'use strict'

// Demonstrates the fix for expressjs/express#7362:
// res.send(ArrayBuffer) used to fall through to res.json(chunk), silently
// sending "{}" with Content-Type: application/json instead of the bytes.

var express = require('../../');

var app = module.exports = express()

app.get('/', function (req, res) {
  res.send('ok');
});

app.get('/arraybuffer', function (req, res) {
  // A raw ArrayBuffer, as produced by fetch()/Web Crypto/WebSocket/FileReader.
  var buf = new ArrayBuffer(10);
  var view = new Uint8Array(buf);
  for (var i = 0; i < view.length; i++) view[i] = i + 1; // 1..10, never all zero
  res.send(buf);
});

/* istanbul ignore next */
if (!module.parent) {
  var port = process.env.PORT || 3000;
  app.listen(port, function () {
    console.log('Express started on port ' + port);
  });
}
