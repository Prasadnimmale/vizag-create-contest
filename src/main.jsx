import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const SKIP_WHITESPACE_CLEANUP_TAGS = new Set(['PRE', 'TEXTAREA', 'SCRIPT', 'STYLE']);

/**
 * Removes indentation-only newline text nodes inserted by formatSsrHtml()
 * so React 19 hydrateRoot() matches the exact SSR DOM tree with zero warnings.
 */
function stripSsrFormattingWhitespace(container) {
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const toRemove = [];
  let node = walker.nextNode();
  while (node) {
    const parentTag = node.parentNode && node.parentNode.nodeName;
    if (
      !SKIP_WHITESPACE_CLEANUP_TAGS.has(parentTag) &&
      /^\r?\n[ \t]*$/.test(node.nodeValue || '')
    ) {
      toRemove.push(node);
    }
    node = walker.nextNode();
  }
  for (const textNode of toRemove) {
    textNode.parentNode?.removeChild(textNode);
  }
}

const rootElement = document.getElementById('root');
const appTree = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Hydrate server-rendered / prerendered HTML when present; otherwise mount fresh
if (rootElement.hasChildNodes() && rootElement.innerHTML.trim() !== '<!--ssr-outlet-->') {
  stripSsrFormattingWhitespace(rootElement);
  hydrateRoot(rootElement, appTree);
} else {
  createRoot(rootElement).render(appTree);
}
