//test class structure
const { test } = require('@playwright/tests') // old method 
import { test, expect } from '@playwright/test'; //new es module. 

test('browser fixture', async ({ browser }) => {  // browser fixture is used to set some configurations or propeties while opening the browser.
    const contect = await browser.newContext()  // properties or cookies is passed as arguement to newContect()
    const page = await contect.newPage()     //new page is opened with privided properties
    await page.goto('http://192.168.50.81:9087/')
    console.log(await page.title())  // titlr() provides the title os the current page 
});

test.only('page fixture test', async ({ page }) => { // page fixture rovides default browser instance.
    await page.goto('https://localhost/')            //.only means only that test will be run
    console.log(await page.title())
    await expect(page).toHaveTitle('SamsoeValidate') //expect(page) provides assertions
});
**********************************************
    //locators
    await page.locator('#Username').fill('')//locator('') method helps to locate the element.
//fill('') method helps to type the text inside the text box.
const username = page.locator('#Username')
await username.fill("")  // Clears the textbox
await username.click() // to click the element

list of elements: where elements with same locator attributes

await username.first().textContent()// to get the text of first element in the element list
await username.last().textContent() //to get the text of last element in the list
await username.nth(index).textContent() //to get the text of nth index element from the list
const allElementText = await username.allTextContents() // to get the text of all elements use allTextContents(). It prints an array of strings.
                                // Auto wait doesnot apply for allTextContents 
to maintain the synchronisation use 2 methods
1. await username.waitForLoadState('networkidle') // this is flaky and not recommended
2. await username.first().waitFor() // waitFor() methos is executable only on single element. so use first() to filter to single element.

CSS locators
1. if Id avalable >> tagname#idname
2.If class name available >> tagname.classname
3.To Use any attribute >> tagname[attribute = 'attribute value']

await page.locator('').textContent() // to get the text from an element use textContect()
