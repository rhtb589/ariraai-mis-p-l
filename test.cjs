const {chromium} = require('playwright')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const {pathToFileURL} = require('node:url')
const path = require('node:path')

async function test() {
  const browser = await chromium.launch({channel:'chrome',headless:true})
  try {
    const page = await browser.newPage({offline:true})
    page.on('pageerror',console.error)
    await page.goto(pathToFileURL(path.resolve('index.html')).href)
    const dir = path.join(require('node:os').homedir(),'Downloads')
    const sources = ['Q3_Stock_and_Ledger_Map_Mar26','Q2_Sales_Register_Mar26','Q1_Tally_PL_Export_Mar26']
    await page.setInputFiles('input',sources.map((file,i)=>({
      name:'source-'+i+'.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      buffer:fs.readFileSync(path.join(dir,file+'.xlsx'))
    })))
    await page.waitForSelector('#report:visible,#message:visible',{timeout:5000})
    assert.equal(await page.isVisible('#message'),false,await page.innerText('#message'))
    assert.match(await page.innerText('#audit'),/Difference\s+0\.00/)
    assert.match(await page.innerText('#pl'),/EBITDA\s+1,16,705\.72/)
    for(const [button,name] of [['#downloadPL','Profit_And_Loss_March_2026.xlsx'],['#save','Brand_MIS_March_2026.xlsx']]){
      const [download] = await Promise.all([page.waitForEvent('download',{timeout:5000}),page.click(button)])
      assert.equal(download.suggestedFilename(),name)
      await download.saveAs(path.join('outputs/mar26',name))
      console.log('Verified',name)
    }
    await page.click('#clear')
    await page.waitForSelector('#start')
  } finally {
    await browser.close()
  }
}
test()
