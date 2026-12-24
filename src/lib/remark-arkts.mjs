// Shiki 没有 ArkTS / ArkUI 语法，这里把 ets / arkts 代码块别名到 ts。
// ArkTS 是 TS 超集：struct、@Component、@State 能正常着色，
// 少数 ArkUI 专有关键字会被当成普通标识符，可接受。
const ALIASES = new Set(['ets', 'arkts', 'arkui']);

function walk(node) {
  if (node && node.type === 'code' && typeof node.lang === 'string') {
    const lang = node.lang.split(/\s+/)[0].toLowerCase();
    if (ALIASES.has(lang)) {
      node.lang = 'ts';
    }
  }
  if (node && Array.isArray(node.children)) {
    node.children.forEach(walk);
  }
}

export default function remarkArkts() {
  return (tree) => walk(tree);
}
