const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

const RAW_INLINE_TAGS = new Set(['svg', 'pre', 'textarea', 'script', 'style']);

const BLOCK_TAGS = new Set([
  'div',
  'header',
  'nav',
  'main',
  'section',
  'footer',
  'article',
  'aside',
  'ul',
  'ol',
  'li',
  'form',
  'fieldset',
  'figure',
  'figcaption',
  'table',
  'thead',
  'tbody',
  'tr',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'p',
  'video',
  'source',
  'hr',
  'blockquote',
  'dl',
  'dt',
  'dd',
]);

/**
 * Formats React SSR HTML with clean line breaks and indentation ONLY between
 * adjacent HTML tags so text nodes and inline content remain untouched.
 * Paired with whitespace-node cleanup in src/main.jsx before hydrateRoot().
 */
export function formatSsrHtml(html, baseIndent = 6) {
  const tokens = html.match(/<!--[\s\S]*?-->|<[^>]+>|[^<]+/g);
  if (!tokens) return html;

  let out = '';
  let depth = 0;
  let rawDepth = 0;
  let prevWasTag = false;
  let prevWasBlockTag = false;

  const indent = (d) => ' '.repeat(baseIndent + Math.max(0, d) * 2);

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const isComment = token.startsWith('<!--');
    const isTag = !isComment && token.startsWith('<');

    if (!isTag) {
      out += token;
      prevWasTag = isComment;
      prevWasBlockTag = false;
      continue;
    }

    const match = /^<(\/?)([a-zA-Z0-9-]+)/.exec(token);
    const isClosing = Boolean(match && match[1] === '/');
    const tagName = match ? match[2].toLowerCase() : '';
    const isSelfClosing = token.endsWith('/>') || VOID_TAGS.has(tagName);
    const isRawTag = RAW_INLINE_TAGS.has(tagName);
    const isBlockTag = BLOCK_TAGS.has(tagName);

    if (rawDepth > 0) {
      out += token;
      if (isRawTag) {
        if (isClosing) rawDepth = Math.max(0, rawDepth - 1);
        else if (!isSelfClosing) rawDepth++;
      }
      prevWasTag = true;
      prevWasBlockTag = false;
      continue;
    }

    if (isClosing) {
      depth = Math.max(0, depth - 1);
    }

    const shouldBreak =
      prevWasTag && (isBlockTag || prevWasBlockTag) && !(isClosing && !prevWasBlockTag && !isBlockTag);

    if (shouldBreak) {
      out += `\n${indent(depth)}${token}`;
    } else if (i === 0) {
      out += `\n${indent(depth)}${token}`;
    } else {
      out += token;
    }

    if (isRawTag && !isClosing && !isSelfClosing) {
      rawDepth++;
    } else if (!isClosing && !isSelfClosing) {
      depth++;
    }

    prevWasTag = true;
    prevWasBlockTag = isBlockTag;
  }

  return `${out}\n${' '.repeat(Math.max(0, baseIndent - 2))}`;
}
