// tools/thumb.html を 1200x900 の promo/thumb.png に書き出す(掲載サイトの4:3サムネ用)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900},deviceScaleFactor:1});
await p.goto('file://'+path.resolve(__dirname,'thumb.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
await p.screenshot({path:path.resolve(__dirname,'..','promo','thumb.png')});await b.close()})();
