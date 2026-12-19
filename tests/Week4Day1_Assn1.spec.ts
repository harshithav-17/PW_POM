import {test} from "@playwright/test"


test.describe.serial('Run in serial mode',()=>{
test('Week 4 Day 1 assignment1 - CSS selector',async({page})=>{

    await page.goto("https://leaftaps.com/opentaps/control/main")

    await page.locator('#username').fill('Demosalesmanager')
    await page.locator('#password').fill('crmsfa')
    await page.locator('.decorativeSubmit').click()
    await page.locator('text=CRM/SFA').click()
    await page.waitForTimeout(2000)
    await page.locator('a[href="/crmsfa/control/leadsMain"]').click()
    //await page.locator('input').fill('democsr')
    await page.waitForTimeout(2000)
    await page.waitForTimeout(4000)
    await page.locator('a[href="/crmsfa/control/createLeadForm"]').click()
    await page.waitForTimeout(4000)
    await page.locator('#createLeadForm_companyName').fill(`SG1`)
    await page.locator('#createLeadForm_firstName').fill('John1')
    await page.locator('#createLeadForm_lastName').fill('Wick1')
    await page.locator('#createLeadForm_personalTitle').fill('100000')
    await page.locator('#createLeadForm_generalProfTitle').fill('Mr')
    await page.locator('#createLeadForm_annualRevenue').fill('1200000')
    await page.locator('#createLeadForm_departmentName').fill('Engineering')
    await page.locator('#createLeadForm_dataSourceId').click()
    let sourceCount = page.locator('select[name="dataSourceId"]>option')
    let count = await sourceCount.count()
    console.log(count)
    for(let i=1;i<count;i++)
      console.log(await sourceCount.nth(i).innerText())
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('8739934822')
    await page.locator('.smallSubmit').click()
    console.log(await page.title())

})

test('Week 4 Day 1 assignment2 - CSS selector',async({page})=>{

    await page.goto("https://leaftaps.com/opentaps/control/main")

    await page.locator('#username').fill('Demosalesmanager')
    await page.locator('#password').fill('crmsfa')
    await page.locator('.decorativeSubmit').click()
    await page.locator('text=CRM/SFA').click()
    await page.waitForTimeout(2000)
    await page.locator('a[href="/crmsfa/control/leadsMain"]').click()
    //await page.locator('input').fill('democsr')
    await page.waitForTimeout(2000)
    await page.waitForTimeout(4000)
    await page.locator('a[href="/crmsfa/control/findLeads"]').click()
    await page.locator('#ext-gen248').fill("John1")
    await page.locator('#ext-gen334').click()
    await page.locator('a[href="/crmsfa/control/viewLead?partyId=10104"]').click()
    await page.waitForTimeout(2000)
    await page.locator('ext-gen600').click()
    await page.waitForTimeout(2000)
    await page.locator('#updateLeadForm_companyName').fill("SGames")
    await page.locator('#updateLeadForm_annualRevenue').fill("3000000")
    await page.locator('#updateLeadForm_departmentName').fill("QA Engineer")
    await page.locator('#updateLeadForm_description').fill("Description is updated")
    await page.locator('#ext-gen643').click()
    await page.waitForTimeout(2000)
   //await page.locator()

})
})

