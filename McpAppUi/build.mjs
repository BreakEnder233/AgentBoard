import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templateFile = path.join(__dirname, 'src', 'template.html');
const stylesDir = path.join(__dirname, 'src', 'styles');
const wwwrootDir = path.resolve(__dirname, '..', 'Src', 'AgentBoard.Server', 'wwwroot');
const checkOnly = process.argv.includes('--check');

const STYLE_FILES = [
  'tokens.css',
  'layout.css',
  'board.css',
  'components.css',
  'timeline.css',
  'workflowStudio.css'
];

function normalizeLf(text) {
  return text.replace(/\r\n/g, '\n');
}

// 剔除 zod/v4 中除英文与索引外的多语言包，大幅缩减通过 MCP stdio 传输的单文件体积。
const stripUnusedZodLocalesPlugin = {
  name: 'strip-unused-zod-locales',
  setup(build) {
    build.onLoad({ filter: /[\\/]zod[\\/]v4[\\/]locales[\\/][^\\/]+\.js$/ }, (args) => {
      const base = path.basename(args.path);
      if (base === 'en.js' || base === 'index.js') {
        return null;
      }
      return {
        contents: 'export default () => ({});',
        loader: 'js'
      };
    });
  }
};

const rawCss = STYLE_FILES
  .map(name => normalizeLf(fs.readFileSync(path.join(stylesDir, name), 'utf8')))
  .join('\n\n');
const combinedCss = normalizeLf(esbuild.transformSync(rawCss, {
  loader: 'css',
  minify: true,
  charset: 'utf8'
}).code);

const rawTemplate = normalizeLf(fs.readFileSync(templateFile, 'utf8'))
  .replace(/<!--(?!\s*INLINE_(?:STYLE|SCRIPT)\s*-->)[\s\S]*?-->/g, '')
  .replace(/>\s+</g, '><')
  .trim();
const template = rawTemplate.replace('<!-- INLINE_STYLE -->', () => `<style>${combinedCss}</style>`);

// 1. 构建 MCP App 侧边栏单文件（内联样式与脚本）
const mcpBundle = await esbuild.build({
  entryPoints: [path.join(__dirname, 'src', 'entry-mcp.ts')],
  bundle: true,
  format: 'iife',
  target: ['es2022'],
  minify: true,
  charset: 'utf8',
  treeShaking: true,
  plugins: [stripUnusedZodLocalesPlugin],
  write: false
});

const mcpJs = normalizeLf(mcpBundle.outputFiles[0].text).replaceAll('</script>', '<\\/script>');
const mcpHtml = normalizeLf(template.replace('<!-- INLINE_SCRIPT -->', () => `<script>${mcpJs}</script>`));

// 2. 构建浏览器 Web 版（共用同一套源码与模板，输出 app.js + index.html）
const webBundle = await esbuild.build({
  entryPoints: [path.join(__dirname, 'src', 'entry-web.ts')],
  bundle: true,
  format: 'iife',
  target: ['es2022'],
  minify: true,
  charset: 'utf8',
  treeShaking: true,
  write: false
});

const webJs = normalizeLf(webBundle.outputFiles[0].text);
const webHtml = normalizeLf(template.replace('<!-- INLINE_SCRIPT -->', () => '<script src="/app.js"></script>'));

const artifacts = [
  { name: 'app.js', content: webJs },
  { name: 'index.html', content: webHtml },
  { name: 'mcp-app.html', content: mcpHtml }
];

if (checkOnly) {
  const mismatches = [];
  for (const artifact of artifacts) {
    const outFile = path.join(wwwrootDir, artifact.name);
    if (!fs.existsSync(outFile)) {
      mismatches.push(`${artifact.name} (missing: ${outFile})`);
      continue;
    }
    const diskNormalized = normalizeLf(fs.readFileSync(outFile, 'utf8'));
    const expectedBuf = Buffer.from(artifact.content, 'utf8');
    const actualBuf = Buffer.from(diskNormalized, 'utf8');
    if (!actualBuf.equals(expectedBuf)) {
      mismatches.push(`${artifact.name} (expected ${expectedBuf.length} bytes, actual ${actualBuf.length} bytes)`);
    }
  }
  if (mismatches.length > 0) {
    console.error('wwwroot check failed — out-of-date artifacts detected:');
    for (const item of mismatches) {
      console.error(`  - ${item}`);
    }
    console.error('Run `npm run build` inside McpAppUi/ and commit updated Src/AgentBoard.Server/wwwroot/* files.');
    process.exit(1);
  }
  console.log(`Verified wwwroot artifacts (${artifacts.map(a => a.name).join(', ')}) match source byte-for-byte.`);
} else {
  fs.mkdirSync(wwwrootDir, { recursive: true });
  for (const artifact of artifacts) {
    fs.writeFileSync(path.join(wwwrootDir, artifact.name), artifact.content, 'utf8');
  }
  console.log(`Built MCP App HTML: ${path.join(wwwrootDir, 'mcp-app.html')} (${Buffer.byteLength(mcpHtml, 'utf8')} bytes)`);
  console.log(`Built Web UI: ${path.join(wwwrootDir, 'index.html')} + ${path.join(wwwrootDir, 'app.js')} (${Buffer.byteLength(webJs, 'utf8')} bytes)`);
}
