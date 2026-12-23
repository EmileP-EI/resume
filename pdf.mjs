// pdf.mjs
import puppeteer from 'puppeteer';
import { readFileSync } from 'fs';

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setContent(readFileSync('resume.html', 'utf8'), { waitUntil: 'networkidle0' });
await page.pdf({ path: 'resume.pdf', format: 'A4', printBackground: true });
await browser.close();
console.log('Saved resume.pdf');