const fs=require('node:fs');fs.mkdirSync('public/vendor',{recursive:true});fs.copyFileSync(require.resolve('pdf-lib/dist/pdf-lib.min.js'),'public/vendor/pdf-lib.min.js');fs.copyFileSync(require.resolve('pdf-lib/package.json').replace(/package\.json$/,'LICENSE.md'),'public/vendor/pdf-lib-LICENSE.md');
require('esbuild').buildSync({stdin:{contents:'import QRCode from "qrcode"; window.LocalQRCode = QRCode;',resolveDir:process.cwd()},bundle:true,platform:'browser',minify:true,legalComments:'inline',outfile:'public/vendor/qrcode.js'});fs.copyFileSync(require.resolve('qrcode/package.json').replace(/package\.json$/,'license'),'public/vendor/qrcode-LICENSE');

require('./tool-pages.cjs');
