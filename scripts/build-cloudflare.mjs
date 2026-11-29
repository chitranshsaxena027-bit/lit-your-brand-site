import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist');
const mediaBase = 'https://media.lityourbrand.in';
const topLevelFiles = ['index.html', 'styles.css', 'script.js', 'robots.txt', 'sitemap.xml'];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of topLevelFiles) {
  const source = path.join(root, file);
  try {
    await stat(source);
    await cp(source, path.join(output, file));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

const assets = path.join(root, 'assets');
await cp(assets, path.join(output, 'assets'), {
  recursive: true,
  filter: async (source) => {
    const info = await stat(source);
    return info.isDirectory() || path.extname(source).toLowerCase() !== '.mp4';
  },
});

const htmlPath = path.join(output, 'index.html');
let html = await readFile(htmlPath, 'utf8');
const videoReferences = [...html.matchAll(/(?:src|data-src)=["'](assets\/[^"']+\.mp4)["']/gi)];
if (videoReferences.length === 0) {
  throw new Error('No local MP4 references were found in index.html; refusing to build without checking video URLs.');
}

for (const [, relativeVideo] of videoReferences) {
  const sourceVideo = path.join(root, relativeVideo.replaceAll('/', path.sep));
  await stat(sourceVideo);
}

html = html.replace(
  /((?:src|data-src)=["'])assets\/([^"']+\.mp4)(["'])/gi,
  `$1${mediaBase}/assets/$2$3`,
);
await writeFile(htmlPath, html, 'utf8');

const outputFiles = await readdir(path.join(output, 'assets'), { recursive: true });
if (outputFiles.some((file) => path.extname(file).toLowerCase() === '.mp4')) {
  throw new Error('MP4 file found in the Pages output; refusing to make an oversized Pages asset.');
}

console.log(`Prepared Cloudflare Pages output at ${output}`);
console.log(`External video references: ${videoReferences.length} (upload the original MP4 files to R2 at ${mediaBase}/assets/ before production deployment)`);
