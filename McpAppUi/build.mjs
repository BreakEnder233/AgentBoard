import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entryFile = path.join(__dirname, 'src', 'main.ts');
const templateFile = path.join(__dirname, 'src', 'template.html');
const outFile = path.resolve(__dirname, '..', 'Src', 'AgentBoard.Server', 'wwwroot', 'mcp-app.html');

const bundle = await esbuild.build({
  entryPoints: [entryFile],
  bundle: true,
  format: 'iife',
  target: ['es2022'],
  minify: true,
  write: false
});

const jsCode = bundle.outputFiles[0].text.replaceAll('</script>', '<\\/script>');
const template = fs.readFileSync(templateFile, 'utf8');
const finalHtml = template.replace('<!-- INLINE_SCRIPT -->', () => `<script>${jsCode}</script>`);

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, finalHtml, 'utf8');
console.log(`Built MCP App HTML: ${outFile} (${Buffer.byteLength(finalHtml, 'utf8')} bytes)`);
