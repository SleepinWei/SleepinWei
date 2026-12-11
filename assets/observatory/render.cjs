// Run with Node, Playwright and Chrome on macOS (Avenir Next and Menlo).
// The two existing hero images and the original project captures are inputs.
// Edit profile.html, then run node assets/observatory/render.cjs from the repo.
const { chromium } = require('playwright');
const { join, resolve, posix } = require('node:path');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');

const root = resolve(__dirname, '../..');
const asset = path => posix.normalize('assets/observatory/' + path);
const attr = str => str.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
const toReadme = href => href.startsWith('#') ? '#user-content-' + href.slice(1)
  : /^https:\/\//.test(href) ? href : asset(href);
const link = (href, body) => href ? `<a href="${attr(toReadme(href))}">${body}</a>` : body;
// GitHub switches to a sidebar layout at 768px, narrowing the article.
const phone = '(max-width: 555px), (min-width: 768px) and (max-width: 909px)';
const tablet = '(max-width: 1149px)';
const anchors = ids => ids.map(id => `<a name="${id}" id="${id}"></a>`).join('');
const div = content => `<div>${content}</div>`;

function fragment(item, width = 100) {
  const image = (src, alt) =>
    `<img src="${attr(asset(src))}" width="${width}%" align="top" alt="${attr(alt)}">`;
  if (item.art) return link(item.href, image(item.art, item.alt));
  const source = [[phone,'phone'],[tablet,'tablet']]
    .filter(([,dir]) => dir !== 'tablet' || item.name !== 'hero')
    .map(([media,dir]) => `<source media="${media}" srcset="${asset(dir+'/'+item.name+'.webp')}">`)
    .join('');
  const picture = `<picture>${source}${image('wide/'+item.name+'.webp', item.alt)}</picture>`;
  return anchors(item.ids) + link(item.href, picture);
}

async function readLayout(page) {
  return page.evaluate(() => {
    const describe = el => {
      const row = el.getBoundingClientRect();
      const name = el.dataset.slice;
      const art = el.matches('.art') ? el.querySelector('img') : null;
      const ids = el.id ? [el.id] : [];
      if (name === 'intro') ids.push('about-me','tech-stack');
      return {name, ids, href:el.getAttribute('href'), alt:art?.alt || el.dataset.alt,
        art:art?.getAttribute('src'), x:row.x, y:row.y, width:row.width, height:row.height};
    };
    const output = [];
    for (const el of document.querySelector('main').children) {
      if (el.hasAttribute('data-row')) output.push([...el.children].map(describe));
      else if (el.matches('section')) output.push(...[...el.children].map(describe));
      else if (el.matches('details')) {
        const html = el.cloneNode(true);
        html.removeAttribute('class');
        html.removeAttribute('id');
        for (const e of html.querySelectorAll('[id]')) {
          const target = document.createElement('a');
          target.id = target.name = e.id;
          e.removeAttribute('id');
          e.prepend(target);
        }
        output.push({html:html.outerHTML, id:el.id});
      } else output.push(describe(el));
    }
    return output;
  });
}

function markdown(layout) {
  const lines = layout.map(item => {
    if (Array.isArray(item)) {
      const widths = item.length === 2 ? [50,50] : item[0].name.startsWith('repo-') ? [37,33,30] : [33,34,33];
      return div(item.map((cell,i) => fragment(cell, widths[i])).join(''));
    }
    if (item.html) {
      const html = item.html.replace(/(href|src)="([^"]+)"/g,
        (_,key,url) => key + '="' + attr(toReadme(url.replaceAll('&amp;', '&'))) + '"');
      return '\n' + (item.id ? div(anchors([item.id])) + '\n' : '') + html + '\n';
    }
    return div(fragment(item));
  });
  return lines.join('\n').trim() + '\n\n<!--START_SECTION:waka-->\n<!--END_SECTION:waka-->\n';
}

async function render() {
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    let readme;
    for (const [dir,width] of [['wide',840],['tablet',620],['phone',350]]) {
      await fs.mkdir(join(__dirname,dir),{recursive:true});
      const page = await browser.newPage({viewport:{width,height:6000},deviceScaleFactor:2});
      await page.goto(pathToFileURL(join(__dirname,'profile.html')).href);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(Array.from(document.images, i=>i.decode()));
        // Snap the layout to whole CSS pixels so adjacent sections meet cleanly.
        for (const el of document.querySelectorAll('[data-slice], .art')) {
          el.style.height = Math.ceil(el.getBoundingClientRect().height)+'px';
        }
      });
      const layout = await readLayout(page);
      const current = markdown(layout);
      if (readme) assert.equal(current,readme);
      readme = current;
      const cdp = await page.context().newCDPSession(page);
      for (const item of layout.flat()) {
        if (item.html || item.art) continue;
        const {name,x,y,width:w,height} = item;
        assert(name && item.alt && w>0 && height>0);
        if (name==='hero') continue;
        const clip = {x: Math.round(x),y:Math.round(y),width:Math.round(x+w)-Math.round(x),height,scale:2};
        const {data} = await cdp.send('Page.captureScreenshot',
          {format:'webp',quality:96,clip,captureBeyondViewport:true});
        await fs.writeFile(join(__dirname,dir,name+'.webp'),Buffer.from(data,'base64'));
      }
      await page.close();
    }
    for (const [,url] of readme.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
      if (url.startsWith('#')) assert(readme.includes('id="'+url.slice('#user-content-'.length)+'"'),url);
      else if (!url.startsWith('https://')) await fs.access(join(root,url));
    }
    await fs.writeFile(join(root,'README.md'), readme);
  } finally {
    await browser.close();
  }
}
render().catch(err=>{console.error(err);process.exitCode=1;});
