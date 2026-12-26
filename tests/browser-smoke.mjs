// Browser smoke: real Chromium against the deployed site. Keeps failures visible but non-blocking at first.
import { chromium } from 'playwright';
const BASE = (process.env.BASE_URL || 'https://funded-degrees-manchester-git-student-hub-20-zillion-breeze.vercel.app').replace(/\/$/, '');
let fail = 0;
async function check(name, fn) { try { await fn(); console.log('PASS ' + name); } catch (e) { fail++; console.log('FAIL ' + name + ' - ' + e.message.split('\n')[0]); } }
const b = await chromium.launch(); const pg = await b.newPage();
await check('homepage loads with Student Hub brand', async () => { await pg.goto(BASE + '/', { waitUntil: 'load' }); await pg.waitForLoadState('networkidle').catch(() => {}); const html = await pg.content(); if (!/student hub|funded degrees/i.test(html)) throw new Error('brand text missing'); });
await check('courses page lists courses', async () => { await pg.goto(BASE + '/courses.html', { waitUntil: 'domcontentloaded' }); if (!/BSc|HND|BA/i.test(await pg.content())) throw new Error('no course titles'); });
await check('studio login form present', async () => { await pg.goto(BASE + '/studio', { waitUntil: 'domcontentloaded' }); if (!/input/i.test(await pg.content())) throw new Error('no form'); });
await b.close();
process.exit(fail ? 1 : 0);
