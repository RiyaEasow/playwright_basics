import { test,expect } from '@playwright/test';



test.only('page fixture test', async ({ page })=> {

    await page.goto('https://localhost/');
    await page.locator('#Username').fill()
    await page.locator('').textContent()

        await page.getByRole('textbox', { name: 'Username' }).click();
        await page.getByRole('textbox', { name: 'Username' }).fill('admin');
        await page.getByRole('textbox', { name: 'Username' }).press('Tab');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill('S@mso@987');
        await page.getByRole('button', { name: 'LOGIN', exact: true }).click();
        await page.getByText('Dashboard', { exact: true }).click();
        await page.getByRole('link', { name: ' Masters' }).click();
        await page.getByRole('link', { name: ' Document Type' }).click();
        await page.getByRole('heading', { name: 'Document Type' }).click();
        await page.getByRole('heading', { name: 'Document Type' }).click();
        await page.getByRole('button', { name: 'New Document Type' }).click();
        await page.getByRole('textbox', { name: 'Document Type', exact: true }).click();
        await page.getByRole('textbox', { name: 'Document Type', exact: true }).fill('testdoc');
        await page.getByRole('textbox', { name: 'Document Code' }).click();
        await page.getByRole('textbox', { name: 'Document Code' }).fill('testdoc');
        await page.getByRole('textbox', { name: 'Document Type PMS' }).click();
        await page.getByRole('textbox', { name: 'Document Type PMS' }).fill('TTD');
        await page.getByRole('textbox', { name: 'Document Type IGT' }).click();
        await page.getByRole('textbox', { name: 'Document Type IGT' }).fill('TTD');
        await page.getByRole('checkbox', { name: 'Is Active' }).check();
        await page.getByRole('button', { name: 'Create' }).click();
        await page.getByText('Document type created').click();
    });
});
