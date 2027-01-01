// Optional local exporter. Only render trusted local HTML.
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');

async function main() {
  const style = process.argv[2] || "clay";
  if (!["clay","fieldwork"].includes(style)) throw Error("Choose clay or fieldwork");
  const template = style === "fieldwork" ? "fieldwork.html" : "workbook.html";
  const browser = await chromium.launch(process.env.CHROME_CHANNEL ? {channel:process.env.CHROME_CHANNEL} : {});
  try {
    const page = await browser.newPage({viewport:{width:1080,height:1350}});
    await page.route('**/*', route => route.request().url().startsWith('file:') ? route.continue() : route.abort());
    await page.goto(pathToFileURL(path.join(__dirname,'templates',template)).href);
    await page.evaluate(() => document.fonts.ready);
    const pages = page.locator('section');
    const count = await pages.count();
    if (!count) throw Error('No sections found');
    const dir = fs.mkdtempSync(path.join(__dirname,'export-'));
    for (let n=0; n<count; n++) {
      const sheet = pages.nth(n);
      const overflow = await sheet.evaluate(el => el.scrollHeight > 1123 || el.scrollWidth > el.clientWidth);
      if (overflow) throw Error('Content exceeds page '+(n+1)+'. Split it before exporting.');
      await sheet.screenshot({path:path.join(dir,String(n+1).padStart(2,'0')+'.png')});
    }
    await page.pdf({path:path.join(dir,'workbook.pdf'),preferCSSPageSize:true,printBackground:true});
    console.log(dir);
  } finally {
    await browser.close();
  }
}
main().catch(error => {console.error(error.message); process.exitCode=1;});
