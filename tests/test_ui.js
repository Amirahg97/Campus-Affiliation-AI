"use strict";
// Optional end-to-end UI smoke test: npm install --no-save playwright
// and npx playwright install chromium. CAMPUS_CHROME overrides the executable.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

(async()=>{
  const browser=await chromium.launch({
    headless:true,
    ...(process.env.CAMPUS_CHROME?{executablePath:process.env.CAMPUS_CHROME}:{}),
    args:["--no-sandbox"]
  });
  try {
    const page=await browser.newPage({viewport:{width:1440,height:1000},acceptDownloads:true,reducedMotion:"reduce"});
    const errors=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.goto(pathToFileURL(path.resolve(__dirname,"../demo/index.html")).href);
    assert.equal(await page.locator("html").getAttribute("lang"),"ar");
    assert.match(await page.locator("#classification").innerText(),/^منتمٍ/);
    assert.equal(await page.locator("#historyBody tr").count(),1);
    await page.locator("#language").click();
    assert.equal(await page.locator("html").getAttribute("dir"),"ltr");
    assert.equal(await page.locator("#classification").innerText(),"Affiliated (fictional)");
    await page.locator("#sample0").click();
    assert.equal(await page.locator("#classification").innerText(),"Non-affiliated (fictional)");
    await page.locator("#id_exists-0").check();
    assert.equal(await page.locator("#scoreText").innerText(),"—");
    assert.equal(await page.locator("#export").isDisabled(),true);
    await page.locator("#score").fill("65");
    await page.locator("button[type=submit]").click();
    assert.match(await page.locator("#classification").innerText(),/fictional/);
    assert.equal(await page.locator("#historyBody tr").count(),3);
    const downloadPromise=page.waitForEvent("download");
    await page.locator("#export").click();
    const download=await downloadPromise;
    const data=JSON.parse(fs.readFileSync(await download.path(),"utf8"));
    assert.equal(data.synthetic_only,true);
    assert.equal(data.features.extra_verification_score,65);
    await page.locator("#showAccuracy").click();
    assert.equal(await page.locator("#showAccuracy").getAttribute("aria-pressed"),"true");
    assert.match(await page.locator("#curveSummary").innerText(),/accuracy/);
    await page.locator("#showLoss").click();
    assert.match(await page.locator("#curveSummary").innerText(),/loss/);
    await page.locator("#clearHistory").click();
    assert.equal(await page.locator("#historyBody tr").count(),0);
    assert.equal(await page.locator("#historyEmpty").isVisible(),true);
    await page.locator("#reset").click();
    assert.equal(await page.locator("#score").inputValue(),"50");
    assert.equal(await page.locator("#export").isDisabled(),true);
    await page.locator("#sample1").click();
    for(const width of [390,320]){
      await page.setViewportSize({width,height:844});
      for(let i=0;i<2;i++){
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        await page.locator("#language").click();
      }
    }
    await page.locator('a[href="#performance"]').click();
    await page.waitForFunction(()=>document.querySelector('a[href="#performance"]').getAttribute("aria-current")==="location");
    assert.deepEqual(errors,[]);
    console.log("Responsive bilingual UI, prediction controls, chart switch, history, JSON export, and navigation: passed.");
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
