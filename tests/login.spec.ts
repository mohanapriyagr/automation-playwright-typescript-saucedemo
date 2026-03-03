import {test, expect} from '@playwright/test'
import { beforeEach } from 'node:test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login scenarios', () => {
    test.beforeEach(async({page}) => {
        await page.goto('/');
        expect(page).toHaveTitle('Swag Labs');
        await expect(page.getByText('Swag Labs')).toBeVisible;
    });

    test.describe('Negative scenarios', {tag: ['@feature']}, () => {
        test('Login Without Username and Validate Error Message', async({page})=> {
            const loginPage = new LoginPage(page); 
            await loginPage.goto();
            await loginPage.login('','secret_sauce');
            await expect(loginPage.errorMessage).toContainText('Username is required');
         });

        test('Login Without Password and Validate Error Message', async({page})=> {
            const loginPage = new LoginPage(page);
            await loginPage.goto();
            await loginPage.login('standard_user','');
            await expect(loginPage.errorMessage).toContainText('Password is required');
        });

        test('Login with Incorrect Username and Password and Validate Error Message', async({page})=> {
            const loginPage = new LoginPage(page);
            await loginPage.goto();
            await loginPage.login('standard','secret_sauce')
            await expect(loginPage.errorMessage).toContainText('Username and password do not match any user in this service');
        });

        test('Login with Correct Username but Incorrect Password and Validate Error Message', async({page})=> {
            const loginPage = new LoginPage(page);
            loginPage.goto();
            loginPage.login('standard_user','secret');
            await expect(loginPage.errorMessage).toContainText('Username and password do not match any user in this service');
        });
    });

    test.describe('Positive Scenarios', {tag:['@smoke', '@feature']}, () => {
        test('Login with Correct Username and Password', async({page})=> {
            const loginPage = new LoginPage(page);
            loginPage.goto();
            loginPage.login('standard_user', 'secret_sauce');
            await expect(page).toHaveURL('/inventory.html');
        });
    });
});