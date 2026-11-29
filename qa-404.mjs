// qa-404.mjs — QA helper for Ramnad Mart blog.
// Run with the browser-automation skill:
//   node <skill-dir>/browser.mjs http://localhost:3000 --script ./qa-404.mjs
// Reloads the page, records every response with status >= 400
// (broken files, missing images, 404/500 requests) and returns them.

export default async function run(page, ui) {
  const failed = [];
  page.on('response', res => { if (res.status() >= 400) failed.push(res.url() + ' -> ' + res.status()); });
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(1500);
  return { failed };
}
