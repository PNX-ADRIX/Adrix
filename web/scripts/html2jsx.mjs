// One-off porter: turns the static site's HTML pages into Next.js route files (JSX).
// Usage (from web/): node scripts/html2jsx.mjs
// It rewrites links (about.html → /about/), expands [data-btn] buttons, swaps the WebGL
// placeholders for React components and writes app/<route>/page.tsx. Re-running overwrites them.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const SRC = join(here, '..', '..'); // the static site
const APP = join(here, '..', 'app');

const PAGES = [
  { file: 'index.html', out: 'page.tsx', name: 'HomePage' },
  { file: 'services.html', out: 'services/page.tsx', name: 'ServicesPage' },
  { file: 'work.html', out: 'work/page.tsx', name: 'WorkPage' },
  { file: 'about.html', out: 'about/page.tsx', name: 'AboutPage' },
  { file: 'testimonials.html', out: 'testimonials/page.tsx', name: 'TestimonialsPage' },
  { file: 'pricing.html', out: 'pricing/page.tsx', name: 'PricingPage' },
  { file: 'blog.html', out: 'blog/page.tsx', name: 'BlogPage' },
  { file: 'post.html', out: 'post/page.tsx', name: 'PostPage' },
  { file: 'contact.html', out: 'contact/page.tsx', name: 'ContactPage' },
  { file: '404.html', out: 'not-found.tsx', name: 'NotFound' },
];

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const ATTR = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength',
  minlength: 'minLength', autocomplete: 'autoComplete', autofocus: 'autoFocus', novalidate: 'noValidate',
  enctype: 'encType', crossorigin: 'crossOrigin', srcset: 'srcSet', colspan: 'colSpan', rowspan: 'rowSpan',
  datetime: 'dateTime', spellcheck: 'spellCheck', inputmode: 'inputMode', playsinline: 'playsInline',
  allowfullscreen: 'allowFullScreen', contenteditable: 'contentEditable', charset: 'charSet',
  'accept-charset': 'acceptCharset', 'http-equiv': 'httpEquiv', 'xmlns:xlink': 'xmlnsXlink', 'xlink:href': 'xlinkHref',
};
const camel = (s) => s.replace(/[-:]([a-z])/g, (_, c) => c.toUpperCase());

function route(href) {
  if (!href || /^(https?:|mailto:|tel:|#)/.test(href)) return href;
  const m = href.match(/^([\w-]+)\.html(#.*)?$/);
  if (m) return (m[1] === 'index' ? '/' : `/${m[1]}/`) + (m[2] || '');
  if (href.startsWith('assets/')) return `/${href}`;
  return href;
}

function styleObj(css) {
  const parts = css.split(';').map((s) => s.trim()).filter(Boolean).map((decl) => {
    const i = decl.indexOf(':');
    const k = decl.slice(0, i).trim();
    const v = decl.slice(i + 1).trim().replace(/'/g, "\\'");
    const key = k.startsWith('--') ? `'${k}'` : camel(k.replace(/^-ms-/, 'ms-'));
    return `${key}: '${v}'`;
  });
  return `{{ ${parts.join(', ')} } as CSSProperties}`;
}

function parseAttrs(src) {
  const out = [];
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m;
  while ((m = re.exec(src))) out.push([m[1], m[2] ?? m[3] ?? m[4] ?? null]);
  return out;
}

function jsxAttrs(tag, attrs) {
  const type = (attrs.find(([k]) => k === 'type') || [])[1];
  return attrs.map(([k, v]) => {
    const lk = k.toLowerCase();
    if (lk === 'style') return `style=${styleObj(v || '')}`;
    let name = ATTR[lk] || (lk.startsWith('data-') || lk.startsWith('aria-') ? lk : (k.includes('-') ? camel(k) : k));
    if (lk === 'checked') name = 'defaultChecked';
    if (lk === 'value' && (tag === 'textarea' || (tag === 'input' && !['hidden', 'submit', 'button', 'checkbox', 'radio'].includes(type)))) name = 'defaultValue';
    if (v === null) return lk.startsWith('data-') ? `${name}=""` : name;
    if (lk === 'href' || lk === 'src') v = route(v);
    if (['tabindex', 'rows', 'cols', 'maxlength', 'minlength', 'colspan', 'rowspan', 'size', 'span'].includes(lk) && /^-?\d+$/.test(v)) return `${name}={${v}}`;
    return `${name}="${v.replace(/"/g, '&quot;')}"`;
  }).join(' ');
}

const ARROW_JSX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M18 6H8.5M18 6v9.5" /></svg>';

function convert(html, used) {
  // drop scripts and the layout placeholders the React shell now renders
  html = html.replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<div id="site-(header|footer)"><\/div>/g, '');

  // expand data-btn links/buttons into the roll-label markup the engine used to inject
  html = html.replace(/<(a|button)([^>]*\sdata-btn\b[^>]*)>([^<]*)<\/\1>/g, (_, tag, attrs, label) => {
    const t = label.trim();
    let a = attrs.replace(/\sdata-btn\b(="")?/, '');
    a = /class="/.test(a) ? a.replace(/class="([^"]*)"/, (__, c) => `class="${c.split(/\s+/).includes('btn') ? c : `btn ${c}`}"`) : `${a} class="btn"`;
    return `<${tag}${a}><span class="btn__label"><span data-text="${t}">${t}</span></span><span class="btn__icon">__ARROW__</span></${tag}>`;
  });

  // WebGL placeholders → components
  html = html.replace(/<div class="([^"]*)" data-shader aria-hidden="true"><\/div>/g, (_, c) => { used.add('ShaderBackdrop'); return `<ShaderBackdrop className="${c}" />`; });
  html = html.replace(/<div class="hero__canvas" data-particles="adrix" aria-hidden="true"><\/div>/g, () => { used.add('HeroScene'); return '<HeroScene />'; });

  if (used.has('HeroScene')) html = html.replace(/(<section class="section section--line cta">)/, (m) => { used.add('GlassA'); return `${m}<GlassA />`; });

  let out = '';
  const re = /<!--([\s\S]*?)-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[1] !== undefined) {
      const c = m[1].trim().replace(/\*\//g, '* /');
      out += c ? `{/* ${c} */}` : '';
    } else if (m[2]) out += `</${m[2]}>`;
    else if (m[3]) {
      const tag = m[3];
      if (/^[A-Z]/.test(tag)) { out += m[0]; continue; } // already a component
      const attrs = jsxAttrs(tag.toLowerCase(), parseAttrs(m[4] || ''));
      const selfClose = VOID.has(tag.toLowerCase()) || m[5] === '/';
      out += `<${tag}${attrs ? ` ${attrs}` : ''}${selfClose ? ' />' : '>'}`;
    } else if (m[6]) {
      out += m[6].replace(/\{/g, '&#123;').replace(/\}/g, '&#125;').replace(/>/g, '&gt;');
    }
  }
  return out.replace(/__ARROW__/g, ARROW_JSX);
}

for (const p of PAGES) {
  const html = readFileSync(join(SRC, p.file), 'utf8');
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || 'Adrix';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/) || [])[1] || '';
  const used = new Set();
  const jsx = convert(body, used);
  const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const imports = [
    jsx.includes('as CSSProperties') ? "import type { CSSProperties } from 'react';" : '',
    "import type { Metadata } from 'next';",
    used.has('ShaderBackdrop') ? "import ShaderBackdrop from '@/components/three/ShaderBackdrop';" : '',
    used.has('HeroScene') ? "import HeroScene from '@/components/three/HeroScene';" : '',
    used.has('GlassA') ? "import GlassA from '@/components/three/GlassA';" : '',
  ].filter(Boolean).join('\n');
  const file = `// Ported from ../${p.file} by scripts/html2jsx.mjs. Edit freely; re-running the script overwrites it.
${imports}

export const metadata: Metadata = {
  title: ${JSON.stringify(decode(title))},
  description: ${JSON.stringify(decode(desc))},
};

export default function ${p.name}() {
  return (
    <>
${jsx.split('\n').map((l) => (l.trim() ? `      ${l}` : '')).join('\n').replace(/\n{3,}/g, '\n\n')}
    </>
  );
}
`;
  const dest = join(APP, p.out);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, file);
  console.log('wrote', p.out, used.size ? `(uses ${[...used].join(', ')})` : '');
}
