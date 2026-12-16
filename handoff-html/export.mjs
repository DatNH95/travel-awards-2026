// Development-only exporter. Not loaded by the delivered pages.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { flattenDocument, flattenStyles, embedSvgAssets } from './structure.mjs';
import {packageHandoffStyles,updateHandoffStyleLinks} from './styles.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.HANDOFF_PLAYWRIGHT_PATH || 'C:/Users/haidat/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const root = process.cwd();
const out = path.join(root, 'handoff-html');
const args = process.argv.slice(2);
const pagesOnly = args.includes('--pages-only');
const selectedFiles = args.filter(arg => !arg.startsWith('--'));
if (pagesOnly && selectedFiles.length === 0) throw new Error('--pages-only requires a list of HTML files.');
if (!pagesOnly) {
await fs.mkdir(path.join(out, 'css'), {recursive:true});
await fs.mkdir(path.join(out, 'js'), {recursive:true});
const reset = `/* Minimal native reset, replacing Tailwind preflight. */
@layer reset {
*,::before,::after { box-sizing:border-box; border:0 solid; }
html { line-height:1.5; -webkit-text-size-adjust:100%; tab-size:4; }
body { margin:0; } h1,h2,h3,h4,h5,h6 { margin:0; font-size:inherit; font-weight:inherit; }
button,input,select,textarea { font:inherit; color:inherit; letter-spacing:inherit; margin:0; padding:0; background:transparent; border-radius:0; }
button,[type=button],[type=submit] { appearance:button; } button:not(:disabled),summary { cursor:pointer; }
a { color:inherit; text-decoration:inherit; } ol,ul { list-style:none; margin:0; padding:0; }
p,blockquote,figure,fieldset,dl,dd { margin:0; } fieldset,legend { padding:0; }
img,svg,video { display:block; vertical-align:middle; } img,video { max-width:100%; height:auto; }
[hidden] { display:none!important; } textarea { resize:vertical; }
.sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
}
@font-face { font-family:HandoffNews; src:url('../fonts/merriweather/merriweather-bold.ttf') format('truetype'); font-weight:700; font-style:normal; font-display:swap; }
.news-site, .home-tin-tuc { --font-news-title:HandoffNews; }
`;
let tokens = await fs.readFile(path.join(root,'src/styles/tokens.css'),'utf8');
tokens = tokens.replace('@theme static', ':root').replace(/\s*--[\w-]+-\*:\s*initial;/g,'');
await fs.writeFile(path.join(out,'css/tokens.css'),tokens);
let global = await fs.readFile(path.join(root,'src/app/globals.css'),'utf8');
global = global.replace(/^@import[^\n]*\n/gm,'');
global += '\n' + (await fs.readFile(path.join(root,'src/styles/nomination-guide-icons.css'),'utf8')).replaceAll('/assets/','../assets/');
const postcssFolder = (await fs.readdir(path.join(root,'node_modules/.pnpm'))).find(name=>name.startsWith('postcss@'));
const postcss = require(path.join(root,'node_modules/.pnpm',postcssFolder,'node_modules/postcss'));
const baseStyles = postcss.parse(reset+'\n'+global);
baseStyles.walkRules(rule=>{if(/\.(preview-|landing-demo-)/.test(rule.selector))rule.remove();});
baseStyles.walkAtRules(rule=>{if(rule.nodes&&!rule.nodes.length)rule.remove();});
await fs.writeFile(path.join(out,'css/base.css'),flattenStyles(baseStyles.toString())+'\n.section-layout { padding-block: 0; }\n');
for (const [source,name] of [['src/app/home.css','home'],['src/components/destination-gallery.css','destination-gallery'],['src/app/(phase-1)/the-le/rules.css','rules'],['src/app/(phase-1)/tin-tuc/news.css','news'],['src/app/(phase-1)/dang-ky-de-cu/nomination.css','nomination']]) {
  const css = ((await fs.readFile(path.join(root,source),'utf8'))+(name==='nomination'?'\n'+await fs.readFile(path.join(root,'src/app/(phase-1)/dang-ky-de-cu/nomination-ux.css'),'utf8'):'')).replaceAll('/assets/','../assets/');
  await fs.writeFile(path.join(out,`css/${name}.css`),flattenStyles(css)+(name==='destination-gallery'?'\n.wrap-homepage > .destination-gallery { padding-block: 0; }\n':''));
}
await fs.cp(path.join(root,'public/assets'),path.join(out,'assets'),{recursive:true,filter:source=>path.relative(path.join(root,'public/assets'),source).split(path.sep)[0]!=='decor'});
for(const name of ['regular-rounded','brands']) {
  const file=path.join(out,`assets/icons/flaticon/uicons-${name}.css`);
  await fs.writeFile(file,(await fs.readFile(file,'utf8')).replaceAll('/assets/icons/flaticon/','./'));
}
await fs.cp(path.join(root,'public/fonts'),path.join(out,'fonts'),{recursive:true});
const fontLicense=path.join(out,'fonts/merriweather/OFL.txt');
await fs.writeFile(fontLicense,(await fs.readFile(fontLicense,'utf8')).replace(/[ \t]+$/gm,''));
for(const file of (await fs.readdir(path.join(out,'css'))).filter(file=>file.endsWith('.css'))) {
  const target=path.join(out,'css',file);
  await fs.writeFile(target,await embedSvgAssets(await fs.readFile(target,'utf8'),path.dirname(target)));
}
await packageHandoffStyles(out);
if(process.argv.includes('--styles-only')) { await updateHandoffStyleLinks(out); console.log('Phase 1 styles refreshed.'); process.exit(0); }
}
const categories = [...Array.from({length:6},(_,i)=>`tru-cot-${i+1}`),...Array.from({length:9},(_,i)=>`tien-phong-${i+1}`)];
const newsSource = await fs.readFile(path.join(root,'src/data/news.ts'),'utf8');
const slugs = [...newsSource.matchAll(/(?:slug:|'slug':|"slug":)\s*['"]([^'"]+)['"]/g)].map(m=>m[1]).filter(s=>!s.includes('`'));
slugs.push(...Array.from({length:71},(_,i)=>`cau-chuyen-du-lich-${i+1}`));
const routes = [['/','index.html','home'],['/the-le','the-le.html','rules'],['/tin-tuc','tin-tuc.html','news'],['/dang-ky-de-cu','dang-ky-de-cu.html','nomination'],['/dang-ky-de-cu?preview=3','xac-nhan.html','nomination'],['/dang-ky-de-cu?preview=4','thanh-cong.html','nomination']];
for(const id of ['tien-phong-1','tien-phong-8']) routes.push(['/dang-ky-de-cu?preview=3&category='+id,'xac-nhan-'+id+'.html','nomination']);
routes.push(...['chinh-sua-ho-so.html','xac-nhan-cap-nhat.html','cap-nhat-thanh-cong.html'].map((file,index)=>[`/dang-ky-de-cu?preview=${index===1?3:4}`,file,'nomination',index===0?1:0]));
for(const id of categories) for(let part=0;part<6;part++) routes.push([`/dang-ky-de-cu?category=${id}&step=2`,`dang-ky-${id}${part?`-phan-${part+1}`:''}.html`,'nomination',0,part]);
for(let i=2;i<=7;i++) routes.push([`/tin-tuc?page=${i}`,`tin-tuc-${i}.html`,'news']);
for(const slug of new Set(slugs)) routes.push([`/tin-tuc/${slug}`,`tin-${slug}.html`,'news']);
const browser = await chromium.launch({channel:'msedge',headless:true});
const page = await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
await page.addInitScript(`window.flattenHandoffDocument = ${flattenDocument.toString()}`);
let count = 0;
for(const [route,file,kind,editStage,partIndex] of routes.filter(([,file]) => !selectedFiles.length || selectedFiles.includes(file))) {
  await page.goto((process.env.HANDOFF_SOURCE_URL || 'http://127.0.0.1:3001')+route,{waitUntil:'networkidle'});
  if(kind==='nomination') await page.waitForSelector('.nomination-layout');
  if(editStage) {
    await page.getByRole('button',{name:'Chỉnh sửa hồ sơ',exact:true}).click();
    await page.locator('#nomination-jump-part').waitFor({state:'attached'});
  }
  // Capture both tab panels; keep the initial tab visible.
  if(partIndex && await page.locator('#nomination-jump-part').count()) await page.locator('#nomination-jump-part').selectOption(String(partIndex),{force:true});
  const tablist = page.locator('[role=tablist]').first();
  let secondPanel = null;
  if(await tablist.count()) {
    const initialIndex = await tablist.locator('[role=tab]').evaluateAll(tabs=>tabs.findIndex(tab=>tab.getAttribute('aria-selected')==='true'));
    await tablist.locator('[role=tab]').nth(1-initialIndex).click();
    await page.waitForFunction(index => document.querySelectorAll('[role=tablist] [role=tab]')[index]?.getAttribute('aria-selected') === 'true',1-initialIndex);
    secondPanel = await page.locator('[role=tabpanel]').filter({visible:true}).first().evaluate(el=>el.outerHTML);
    await tablist.locator('[role=tab]').nth(initialIndex).click();
    await page.waitForFunction(index => document.querySelectorAll('[role=tablist] [role=tab]')[index]?.getAttribute('aria-selected') === 'true',initialIndex);
  }
  const html = await page.evaluate(({kind,secondPanel})=> {
    const doc = document.cloneNode(true);
    doc.querySelectorAll('script,link,style,meta[name=next-size-adjust],nextjs-portal').forEach(el=>el.remove());
    const walker = doc.createTreeWalker(doc,NodeFilter.SHOW_COMMENT); const comments=[];
    while(walker.nextNode()) comments.push(walker.currentNode); comments.forEach(el=>el.remove());
    doc.querySelectorAll('[hidden]').forEach(el=>{if(el.id?.startsWith('S:')) el.remove();});
    doc.querySelectorAll('*').forEach(el=>{
      for(const attr of [...el.attributes]) if(attr.name.startsWith('data-next') || attr.name.startsWith('data-nimg') || attr.name.startsWith('on')) el.removeAttribute(attr.name);
      const cls=[...el.classList].filter(c=>!c.startsWith('__')&&!c.startsWith('merriweather_')); if(el.hasAttribute('class')) el.setAttribute('class',cls.join(' '));
      if(el.tagName==='IMG') {const src=el.getAttribute('src')||''; if(src.startsWith('/_next/image')) el.setAttribute('src',new URL(src,location.origin).searchParams.get('url')); el.removeAttribute('srcset'); el.removeAttribute('sizes');}
    });
    if(secondPanel) {const panel=doc.querySelector('[role=tabpanel]');const holder=doc.createElement('div');holder.innerHTML=secondPanel;if(!doc.getElementById(holder.firstChild.id)){holder.firstChild.hidden=true;panel.after(holder.firstChild);}}
    doc.querySelectorAll('source[srcset]').forEach(node=>node.setAttribute('srcset',node.getAttribute('srcset').replace(/(^|,\s*)\/(assets|fonts)\//g,'$1$2/')));
    doc.querySelectorAll('.home-award-count').forEach(el=>{if(el.textContent.trim()==='0')el.textContent='15';});
    const head=doc.querySelector('head');
    for(const name of ['tokens','font','base','home',...(kind==='home'?['destination-gallery']:[kind]),'icons']) {const link=doc.createElement('link');link.rel='stylesheet';link.href=`css/${name}.css`;head.append(link);}
    const script=doc.createElement('script');script.src='js/handoff.js';script.defer=true;head.append(script);
    window.flattenHandoffDocument(doc);
    doc.documentElement.setAttribute('lang','vi');
    return '<!doctype html>\n'+doc.documentElement.outerHTML;
  },{kind,secondPanel});
  // Flat portable paths, including pagination and category deep links.
  let clean=html.replace(/(href|src|poster)="([^"]+)"/g,(whole,attr,value)=> {
    if(value.startsWith('/assets/')||value.startsWith('/fonts/')) return `${attr}="${value.slice(1)}"`;
    if(!value.startsWith('/')) return whole;
    const u=new URL(value.replaceAll('&amp;','&'),'http://local');let dest;
    if(u.pathname==='/') dest='index.html';
    else if(u.pathname==='/the-le')dest='the-le.html';
    else if(u.pathname==='/binh-chon')dest='../hand-off-phase%202/binh-chon.html';
    else if(u.pathname==='/tin-tuc')dest=u.searchParams.get('page')&&u.searchParams.get('page')!=='1'?`tin-tuc-${u.searchParams.get('page')}.html`:'tin-tuc.html';
    else if(u.pathname.startsWith('/tin-tuc/'))dest=`tin-${u.pathname.split('/').pop()}.html`;
    else if(u.pathname==='/dang-ky-de-cu')dest='dang-ky-de-cu.html'+(u.search?'?'+u.searchParams.toString():'');
    else if(u.pathname==='/dang-ky-30-plus')dest='dangky-30plus-travel/dang-ky-30-plus.html';
    return dest?`${attr}="${dest}${u.hash}"`:whole;
  });
  // Readable block boundaries without adding whitespace inside inline text.
  clean=clean.replace(/><(?=\/?(?:html|head|body|main|header|footer|nav|section|article|aside|div|form|fieldset|ul|ol|li|h[1-6]|p|dialog|details|summary|link|meta|script)\b)/g,'>\n<');
  for(let attempt=0; ; attempt++) {
    try { await fs.writeFile(path.join(out,file),clean); break; }
    catch(error) { if(error.code!=='UNKNOWN'||attempt>=7) throw error; await new Promise(resolve=>setTimeout(resolve,250)); }
  }
  if(++count%15===0) console.log(`Exported ${count}/${routes.length}`);
}
await browser.close();
if (!pagesOnly) {
const {exportTravelGlow}=await import('./travel-glow.mjs');
await exportTravelGlow();
const {syncNominationDeadline}=await import('./nomination-deadline.mjs');
await syncNominationDeadline();
await fs.writeFile(path.join(out,'manifest.json'),JSON.stringify({pages:routes.map(([source,file,,editStage])=>({source,file,...(editStage?{editStage}:{})})),categories},null,2));
}
console.log(`Done: ${count} HTML pages`);
if(!selectedFiles.length || selectedFiles.some(file=>/^(dang-ky|xac-nhan|thanh-cong|chinh-sua|cap-nhat)/.test(file))) {
  const {finishRegistrationHandoff}=await import('./registration-handoff.mjs');
  await finishRegistrationHandoff(pagesOnly ? selectedFiles : undefined);
}
