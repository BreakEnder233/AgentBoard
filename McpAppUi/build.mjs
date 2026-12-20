import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templateFile = path.join(__dirname, 'src', 'template.html');
const stylesDir = path.join(__dirname, 'src', 'styles');
const wwwrootDir = path.resolve(__dirname, '..', 'Src', 'AgentBoard.Server', 'wwwroot');

const STYLE_FILES = [
  'tokens.css',
  'layout.css',
  'board.css',
  'components.css',
  'timeline.css',
  'workflowStudio.css'
];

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
  .map(name => fs.readFileSync(path.join(stylesDir, name), 'utf8'))
  .join('\n\n');
const combinedCss = esbuild.transformSync(rawCss, {
  loader: 'css',
  minify: true,
  charset: 'utf8'
}).code;

const rawTemplate = fs.readFileSync(templateFile, 'utf8')
  .replace(/<!--(?!\s*INLINE_(?:STYLE|SCRIPT)\s*-->)[\s\S]*?-->/g, '')
  .replace(/>\s+</g, '><')
  .trim();
const template = rawTemplate.replace('<!-- INLINE_STYLE -->', () => `<style>${combinedCss}</style>`);

fs.mkdirSync(wwwrootDir, { recursive: true });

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

const mcpJs = mcpBundle.outputFiles[0].text.replaceAll('</script>', '<\\/script>');
const mcpHtml = template.replace('<!-- INLINE_SCRIPT -->', () => `<script>${mcpJs}</script>`);
const mcpOutFile = path.join(wwwrootDir, 'mcp-app.html');
fs.writeFileSync(mcpOutFile, mcpHtml, 'utf8');
console.log(`Built MCP App HTML: ${mcpOutFile} (${Buffer.byteLength(mcpHtml, 'utf8')} bytes)`);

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

const webJsOutFile = path.join(wwwrootDir, 'app.js');
fs.writeFileSync(webJsOutFile, webBundle.outputFiles[0].text, 'utf8');

const webHtml = template.replace('<!-- INLINE_SCRIPT -->', () => '<script src="/app.js"></script>');
const webHtmlOutFile = path.join(wwwrootDir, 'index.html');
fs.writeFileSync(webHtmlOutFile, webHtml, 'utf8');
console.log(`Built Web UI: ${webHtmlOutFile} + ${webJsOutFile} (${Buffer.byteLength(webBundle.outputFiles[0].text, 'utf8')} bytes)`);
