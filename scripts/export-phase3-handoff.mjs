import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { embedSvgAssets, flattenDocument, flattenStyles } from '../handoff-html/structure.mjs';
import { packageHandoffStyles } from '../handoff-html/styles.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/haidat/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const output = path.resolve('hand-off-phase 3');
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:3001';
const scope = 'src/app/(phase-2)';
const postcssFolder = (await fs.readdir('node_modules/.pnpm')).find((name) => name.startsWith('postcss@'));
const postcss = require(path.resolve('node_modules/.pnpm', postcssFolder, 'node_modules/postcss'));
const styles = ['tokens', 'font', 'base', 'voting', 'home', 'icons'];
const localPages = new Map([['/phase-3', 'index.html']]);
const creditByImage = new Map();
const assets = new Set();

function asset(name) {
  assets.add(decodeURIComponent(name.split(/[?#]/, 1)[0]));
  return name;
}

function portable(html) {
  return html.replace(/\b(href|src|poster)="(\/[^"/][^"]*|\/)"/g, (_, attribute, url) => {
    if (/^\/(?:assets|fonts)\//.test(url)) return `${attribute}="${asset(url.slice(1))}"`;
    const { pathname, search, hash } = new URL(url.replaceAll('&amp;', '&'), base);
    const slug = pathname.split('/').at(-1);
    let file = localPages.get(pathname);
    if (!file && pathname === '/phase-2') file = '../hand-off-phase 2/index.html';
    if (!file && pathname === '/binh-chon') file = '../hand-off-phase 2/binh-chon.html';
    if (!file && pathname === '/30plus-travel') file = '../hand-off-phase 2/30plus-travel.html';
    if (!file && pathname.startsWith('/binh-chon/')) file = `../hand-off-phase 2/ho-so-${slug}.html`;
    if (!file && pathname.startsWith('/30plus-travel/')) file = `../hand-off-phase 2/30plus-${slug}.html`;
    if (!file && pathname === '/') file = '../handoff-html/index.html';
    if (!file && ['/the-le', '/tin-tuc'].includes(pathname)) file = `../handoff-html/${slug}.html`;
    if (!file && pathname.startsWith('/tin-tuc/')) file = `../handoff-html/tin-${slug}.html`;
    if (!file) throw new Error(`Unmapped Phase 3 link: ${url}`);
    return `${attribute}="${file}${search.replaceAll('&', '&amp;')}${hash}"`;
  });
}

const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await page.addInitScript(`window.flattenHandoffDocument=${flattenDocument.toString()}`);
  async function visit(route) {
    const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
    if (!response?.ok()) throw Error(`${route} returned ${response?.status()}`);
  }
  await fs.mkdir(path.join(output, 'css'), { recursive: true });
  localPages.set('/phase-3/ket-thuc-khao-sat','ket-thuc-khao-sat.html');
  localPages.set('/phase-3/live-stream','live-stream.html');
  localPages.set('/phase-3/ket-qua','ket-qua.html');
  localPages.set('/phase-3/ho-so','ho-so.html');
  await visit('/phase-3');
  for (const route of await page.locator('.gala-winners h3 a[href^="/phase-3/ho-so/"]').evaluateAll(links => links.map(link => link.getAttribute('href')))) {
    localPages.set(route, `ho-so-${route.split('/').at(-1)}.html`);
  }
  const profiles=JSON.parse(await fs.readFile('src/data/voting-profiles.json','utf8'));
  for(const profile of profiles)localPages.set('/phase-3/ho-so/'+profile.slug,'ho-so-'+profile.slug+'.html');
  const categories=Object.fromEntries(profiles.map(profile=>[profile.slug,profile.categoryId]));
  const glowSource=await fs.readFile('src/data/travel-glow-entries.ts','utf8');
  for(const match of glowSource.slice(glowSource.indexOf('const extraGalaStories')).matchAll(/slug: '([a-z0-9-]+)'/g))localPages.set('/30plus-travel/'+match[1],'30plus-'+match[1]+'.html');
  const episodeSource=await fs.readFile('src/data/vietnam-now-episodes.ts','utf8');
  const episodes=JSON.parse(episodeSource.slice(episodeSource.indexOf('= [')+2,episodeSource.lastIndexOf(']')+1));
  const homeRoutes=new Set(['/phase-3','/phase-3/ket-thuc-khao-sat','/phase-3/live-stream','/phase-3/ket-qua']);
  for(const [route,file] of localPages){
    const homepage=homeRoutes.has(route);
    await visit(route);
    let moreButton=null,batch=0,otherAwardPanel=null;
    const episodeSnapshots=[],directoryGroups=[];
    if(homepage){
      const more=page.locator('#travel-glow-winners .travel-glow-more button');
      if(await more.count()){
        batch=await page.locator('#travel-glow-winner-list > article').count();
        moreButton=await more.evaluate(node=>node.parentElement.outerHTML);
        while(await more.count()){const count=await page.locator('#travel-glow-winner-list > article').count();await more.click();await page.waitForFunction(n=>document.querySelector('#travel-glow-winner-list').childElementCount>n,count);}
      }
      const tabs=page.locator('.home-award-tabs [role="tab"]');
      if(await tabs.count()>1){await tabs.nth(1).click();otherAwardPanel=await page.locator('#award-panel-1').evaluate(node=>node.outerHTML);await tabs.first().click();}
      const choices=page.locator('.vietnam-now-episode-choice');
      for(const choice of await choices.all()){await choice.click();episodeSnapshots.push(await page.locator('.vietnam-now-episode').evaluate(node=>node.outerHTML));}
      if(await choices.count())await choices.first().click();
    }
    const browserSection=page.locator('.home-voting');
    if(await browserSection.count()){
      const triggers=browserSection.locator('.voting-group-trigger');
      for(let group=0;group<2;group++){
        await triggers.nth(group).click();
        await browserSection.locator('.voting-group-menu button').first().click();
        const snapshot=await browserSection.evaluate(section=>({filters:[...section.querySelectorAll('.voting-category-filters button')].map(button=>button.textContent.trim()),cards:[...section.querySelectorAll('.voting-grid > article')].map(card=>({html:card.outerHTML,slug:card.querySelector('h3 a').getAttribute('href').split('/').pop()}))}));
        snapshot.cards.forEach(card=>card.category=categories[card.slug]||card.slug.match(/^(?:tru-cot|tien-phong)-\d+/)?.[0]);
        directoryGroups.push(snapshot);
      }
      await triggers.first().click();
      await browserSection.locator('.voting-group-menu button').first().click();
    }
    if(!homepage && route!=='/phase-3/ho-so') {
      const gallery = page.locator('.voting-detail-gallery');
      const slides = await gallery.locator('.voting-gallery-slide').evaluateAll(nodes => nodes.map(node => node.getAttribute('src')));
      const thumbnails = gallery.locator('.voting-gallery-thumbnails button');
      for (const [index, src] of slides.entries()) {
        if (creditByImage.has(src)) continue;
        if (await thumbnails.count()) await thumbnails.nth(index).click();
        await gallery.getByRole('button', { name: 'Phóng to ảnh' }).click();
        creditByImage.set(src, await gallery.locator('.voting-gallery-credit').evaluate(node => node.outerHTML));
        await gallery.getByRole('button', { name: 'Đóng ảnh phóng to' }).click();
      }
      if (await thumbnails.count()) await thumbnails.first().click();
    }

    const html = await page.evaluate(({ homepage, extraPanel, snapshots, episodes, moreButton, batch, credits, styles, directoryGroups }) => {
      const doc = document.cloneNode(true);
      const parse = (markup) => {
        const template = doc.createElement('template');
        template.innerHTML = markup;
        return template.content.firstElementChild;
      };
      const cleanup = (root) => {
        root.querySelectorAll('script, link, style, meta[name=next-size-adjust], next-route-announcer, nextjs-portal, [hidden][id^="S:"]').forEach(node => node.remove());
        root.querySelectorAll('*').forEach(node => {
          for (const { name } of [...node.attributes]) if (/^on|^data-next|^data-nimg/.test(name)) node.removeAttribute(name);
          for (const cls of [...node.classList]) if (cls.includes('-module__') || cls.startsWith('__')) node.classList.remove(cls);
          if (node.tagName !== 'IMG') return;
          const src = node.getAttribute('src');
          if (src?.startsWith('/_next/image')) node.setAttribute('src', new URL(src, location.origin).searchParams.get('url'));
          node.removeAttribute('srcset');
          node.removeAttribute('sizes');
        });
      };
      cleanup(doc);
      const walker = doc.createTreeWalker(doc, NodeFilter.SHOW_COMMENT);
      const comments = [];
      while (walker.nextNode()) comments.push(walker.currentNode);
      comments.forEach(comment => comment.remove());

      if (homepage) {
        if(extraPanel) {
        const panel = parse(extraPanel);
        cleanup(panel);
        panel.hidden = true;
        doc.querySelector('#award-panel-0').after(panel);
        }
        const list = doc.querySelector('#travel-glow-winner-list');
        if(list && moreButton){[...list.children].slice(batch).forEach(card => { card.hidden = true; });list.after(parse(moreButton));}
        snapshots.forEach((markup, index) => {
          const template = doc.createElement('template');
          template.dataset.episode = String(index);
          template.dataset.release = JSON.stringify(episodes[index]);
          template.content.append(parse(markup));
          cleanup(template.content);
          template.content.querySelector('#vietnam-now-featured').removeAttribute('id');
          template.content.firstElementChild.removeAttribute('aria-labelledby');
          doc.querySelector('.vietnam-now-series').append(template);
        });
      } else {
        doc.querySelectorAll('.voting-gallery-slide').forEach(slide => {
          slide.dataset.credit = credits[slide.getAttribute('src')] || '';
        });
      }

      if(directoryGroups.length){
        const section=doc.querySelector('.home-voting');
        directoryGroups.forEach((group,index)=>{
          const template=doc.createElement('template');template.dataset.galaGroup=String(index);template.dataset.filters=JSON.stringify(group.filters);
          for(const item of group.cards){const card=parse(item.html);cleanup(card);card.dataset.category=item.category;template.content.append(card);}
          section.append(template);
        });
      }
      const ids = new Map();
      doc.querySelectorAll('[id]').forEach(node => {
        if (/^_R_|^:R/.test(node.id)) ids.set(node.id, `phase3-control-${ids.size + 1}`);
      });
      doc.querySelectorAll('*').forEach(node => {
        for (const name of ['id', 'for', 'aria-controls', 'aria-labelledby', 'aria-describedby', 'aria-activedescendant']) {
          if (node.hasAttribute(name)) node.setAttribute(name, node.getAttribute(name).split(' ').map(value => ids.get(value) || value).join(' '));
        }
      });
      window.flattenHandoffDocument(doc);
      let main = doc.querySelector('#main');
      if (!homepage && main?.children.length === 1 && main.firstElementChild.matches('section.voting-detail')) {
        const detail = main.firstElementChild;
        detail.id = 'main';
        main.replaceWith(detail);
        main = detail;
      }
      if (main) main.setAttribute('role', 'main');
      doc.querySelector('.home-award-count')?.replaceChildren('15');
      for (const name of styles) {
        const link = doc.createElement('link');
        link.rel = 'stylesheet';
        link.setAttribute('href', `css/${name}.css`);
        doc.head.append(link);
      }
      const script = doc.createElement('script');
      script.setAttribute('src', 'js/handoff.js');
      script.defer = true;
      doc.head.append(script);
      return '<!doctype html>\n' + doc.documentElement.outerHTML;
    }, { homepage, extraPanel: otherAwardPanel, snapshots: episodeSnapshots, episodes, moreButton, batch, credits: Object.fromEntries(creditByImage), styles, directoryGroups });
    await fs.writeFile(path.join(output, file), portable(html).replace(/><(?=\/?(?:head|body|header|footer|nav|section|article|aside|div|form|ul|ol|li|h[1-6]|p|dialog|link|meta|script)\b)/g, '>\n<') .replace(/[ \t]+$/gm,'') + '\n');
  }

  for (const name of ['tokens', 'base']) await fs.copyFile(`handoff-html/css/${name}.css`, path.join(output, `css/${name}.css`));
  async function writeStyles(name, files) {
    const text = (await Promise.all(files.map(file => fs.readFile(file, 'utf8')))).join('\n');
    const css = postcss.parse(flattenStyles(text.replaceAll('/assets/', '../assets/')));
    css.walkDecls(declaration => {
      if (/\/key-visual\/(travel-glow-camera\.jpg|BG1(?:%20| )(?:Mobile\.png|SVG\.svg))/.test(declaration.value)) declaration.remove();
    });
    await fs.writeFile(path.join(output, `css/${name}.css`), css.toString());
  }
  await writeStyles('home', ['src/app/home.css']);
  await writeStyles('voting', [
    `${scope}/binh-chon/voting.css`, `${scope}/phase-2.css`, `${scope}/30plus-travel/[slug]/detail.css`,
    `${scope}/phase-2/vietnam-now.css`, `${scope}/phase-2/phase-2-motion.css`,
    `${scope}/phase-3/gala-hero.css`, `${scope}/phase-3/gala-livestream.css`, `${scope}/phase-3/phase-3.css`,
  ]);
  await packageHandoffStyles(output, { phase: 2, splitFontFamilies: true });
  for (const name of styles) {
    const file = path.join(output, `css/${name}.css`);
    const css = await fs.readFile(file, 'utf8');
    for (const match of css.matchAll(/url\(\s*['"]?\.\.\/((?:assets|fonts)\/[^'"()]+)['"]?\s*\)/g)) asset(match[1]);
  }
  for (const name of ['fonts/merriweather/OFL.txt', 'assets/icons/flaticon/NOTICE.md', 'assets/phase-2/NOTICE-vietnam-now.md']) asset(name);
  for (const name of assets) {
    const destination = path.join(output, name);
    await fs.mkdir(path.dirname(destination), { recursive: true });
    const source = path.join('public', name);
    if (name.endsWith('/OFL.txt')) {
      await fs.writeFile(destination, (await fs.readFile(source, 'utf8')).replace(/[ \t]+$/gm, ''));
    } else await fs.copyFile(source, destination);
  }
  const votingStyles = path.join(output, 'css/voting.css');
  await fs.writeFile(votingStyles, await embedSvgAssets(await fs.readFile(votingStyles, 'utf8'), path.dirname(votingStyles)));
  console.log(`Exported ${localPages.size} Phase 3 HTML pages.`);
} finally {
  await browser.close();
}
