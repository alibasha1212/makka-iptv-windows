const fs = require('fs'), path = require('path');
const dst = __dirname;
fs.copyFileSync(require.resolve('hls.js/dist/hls.min.js'), path.join(dst, 'hls.min.js'));
fs.copyFileSync(require.resolve('mpegts.js/dist/mpegts.js'), path.join(dst, 'mpegts.js'));
console.log('libs copied');
