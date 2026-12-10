const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1536,height:1024}});
await p.goto('file:///home/user/aleph-website/public/img/story-b/prison-bars.svg');
await p.waitForTimeout(200);await p.screenshot({path:__dirname+'/barsl.png',omitBackground:true});await b.close()})()
