import {chromium,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5182','--strictPort'],{stdio:['ignore','pipe','inherit']});
let browser;
try {
await new Promise((resolve,reject)=>{server.stdout.on('data',data=>{if(String(data).includes('5182'))resolve()});server.once('error',reject);server.once('exit',code=>reject(new Error('Vite exited '+code)))});
browser=await chromium.launch({args:['--no-sandbox']});
const rows=[{id:2,name:'Buyer Test',email:'buyer@example.test',role:'customer',active:true,tags:[],protected:false,is_owner:false,revision:'a'.repeat(64)},{id:3,name:'Other Manager',email:'manager@example.test',role:'admin',active:true,tags:[],protected:false,is_owner:false,revision:'b'.repeat(64)},{id:4,name:'Protected Owner',email:'owner@example.test',role:'admin',active:true,tags:[],protected:true,is_owner:true,revision:'c'.repeat(64)}];
for(const width of [375,768,1280])for(const owner of [false,true]){
const page=await browser.newPage({viewport:{width,height:900}});let sent;
await page.route('**/backend/**',async route=>{
 const p=new URL(route.request().url()).pathname;
 if(p.endsWith('/api/admin/session'))return route.fulfill({json:{admin:{email:owner?'owner@example.test':'tech@example.test',name:'QA',is_owner:owner}}});
 if(p.endsWith('/api/admin/users'))return route.fulfill({json:{users:rows,page:1,last_page:1,total:rows.length}});
 if(p.endsWith('/api/csrf-token'))return route.fulfill({json:{token:'fixture'}});
 if(p.endsWith('/api/admin/users/2/password')){sent=route.request().postDataJSON();return route.fulfill({json:{user:rows[0]}})}
 return route.fulfill({status:401,json:{}});
});
await page.addInitScript(()=>localStorage.setItem('armaghan:test29:locale:manual','en'));
await page.goto('http://127.0.0.1:5182/#/admin');
await page.locator('.admin-tabs').getByRole('button',{name:/accounts|حساب‌های کاربری/i}).click();
const buyer=page.getByRole('row').filter({hasText:'buyer@example.test'});
const button=buyer.getByRole('button',{name:/Set new password|تعیین رمز جدید/});
await expect(button).toBeVisible();
await expect(page.getByRole('row').filter({hasText:'manager@example.test'}).getByRole('button',{name:/Set new password|تعیین رمز جدید/})).toHaveCount(owner?1:0);
await expect(page.getByRole('row').filter({hasText:'owner@example.test'}).getByRole('button',{name:/Set new password|تعیین رمز جدید/})).toHaveCount(0);
await expect(page.getByRole('row').filter({hasText:'owner@example.test'}).getByRole('link',{name:/Set new password|تعیین رمز جدید/})).toHaveCount(owner?1:0);
await button.click();
const dialog=page.getByRole('dialog');await expect(dialog.getByText('buyer@example.test')).toBeVisible();
await dialog.locator('input[type=password]').nth(0).fill('6789');await dialog.locator('input[type=password]').nth(1).fill('9999');
await dialog.getByRole('button',{name:/^Save$|^ذخیره$/}).click(); await expect(dialog.getByRole('alert')).toBeVisible(); if(sent)throw Error('mismatch was submitted');
await dialog.locator('input[type=password]').nth(1).fill('6789');
await dialog.getByRole('button',{name:/^Save$|^ذخیره$/}).click();
await expect(dialog).toHaveCount(0);if(sent?.password!=='6789'||sent.revision!==rows[0].revision)throw Error('incorrect request');
await page.close();console.log(width,owner?'owner':'technical admin','passed');
}}finally{await browser?.close();server.kill()}
