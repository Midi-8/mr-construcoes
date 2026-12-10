#!/usr/bin/env node
/**
 * MR Construções — Script de otimização de fotografias (.webp)
 *
 * Converte fotografias originais de alta resolução para WebP mantendo:
 * - Os mesmos nomes e pastas em imagens/ (sem alterações no HTML)
 * - Lado maior entre 1600 e 2000 px (por omissão: 1800 px)
 * - Exatamente a mesma proporção (aspect ratio) do ficheiro atual (tolerância <= 1 px)
 * - Orientação EXIF aplicada automaticamente e metadados/GPS removidos por privacidade
 * - Qualidade WebP 88 (reduz automaticamente até 86 se exceder ~600 KB)
 * - Proteção anti-upscale: nunca amplia imagens com resolução inferior ao alvo
 * - Backup automático dos ficheiros atuais antes de substituir
 *
 * COMO USAR:
 * 1. Instalar a dependência temporária (sem alterar package.json):
 *      npm install --no-save sharp
 * 2. Colocar os ficheiros originais de alta resolução numa pasta (ex.: ./originals/)
 *    com o mesmo nome base (ex.: equipa-mr-cofragem.jpg, moradia-minimalista.png, etc.).
 * 3. Pré-visualizar sem alterar ficheiros:
 *      node scripts/optimize-images.mjs --source ./originals --dry-run
 * 4. Executar a conversão (cria backup automático em .image-backups/<timestamp>/):
 *      node scripts/optimize-images.mjs --source ./originals
 *
 * OPÇÕES:
 *   --source <dir>     Pasta com os ficheiros originais (obrigatório)
 *   --max-edge <px>    Lado maior alvo entre 1600 e 2000 (omissão: 1800)
 *   --quality <q>      Qualidade inicial WebP entre 86 e 90 (omissão: 88)
 *   --max-kb <kb>      Limite de peso antes de reduzir até q=86 (omissão: 600)
 *   --allow-native     Re-codifica na resolução nativa do original se <1600 px (nunca faz upscale)
 *   --dry-run          Simula a conversão e imprime a tabela sem gravar
 *   --no-backup        Não cria pasta de backup local (confiar no histórico git)
 */

import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const IMAGES_DIR = path.join(ROOT, 'imagens');

const TARGET_FILES = [
  'equipa-mr-cofragem.webp',
  'alemanha-obra-aerea-1.webp',
  'alemanha-obra-aerea-2.webp',
  'alemanha-cofragem-muro.webp',
  'moradia-minimalista.webp',
  'moradia-minimalista-mobile.webp',
  'casa-banho-marmore.webp',
  'interiores-sala-ripado.webp',
];

const SOURCE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.heic', '.heif', '.tif', '.tiff', '.webp'];

function parseArgs(argv) {
  const args = {
    source: '',
    maxEdge: 1800,
    quality: 88,
    maxKb: 600,
    allowNative: false,
    dryRun: false,
    backup: true,
  };

  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--source' && argv[i + 1]) {
      args.source = argv[++i];
    } else if (a === '--max-edge' && argv[i + 1]) {
      args.maxEdge = Number(argv[++i]);
    } else if (a === '--quality' && argv[i + 1]) {
      args.quality = Number(argv[++i]);
    } else if (a === '--max-kb' && argv[i + 1]) {
      args.maxKb = Number(argv[++i]);
    } else if (a === '--allow-native') {
      args.allowNative = true;
    } else if (a === '--dry-run') {
      args.dryRun = true;
    } else if (a === '--no-backup') {
      args.backup = false;
    } else if (a === '--help' || a === '-h') {
      console.log('Uso: node scripts/optimize-images.mjs --source <pasta-originais> [--max-edge 1800] [--quality 88] [--allow-native] [--dry-run]');
      process.exit(0);
    }
  }

  if (!args.source) {
    console.error('Erro: indique a pasta dos originais com --source <caminho>.');
    process.exit(1);
  }
  if (!Number.isFinite(args.maxEdge) || args.maxEdge < 1600 || args.maxEdge > 2000) {
    console.error('Erro: --max-edge deve estar entre 1600 e 2000 px.');
    process.exit(1);
  }
  if (!Number.isFinite(args.quality) || args.quality < 86 || args.quality > 90) {
    console.error('Erro: --quality deve estar entre 86 e 90.');
    process.exit(1);
  }
  return args;
}

async function loadSharp() {
  try {
    const mod = await import('sharp');
    return mod.default || mod;
  } catch {
    try {
      const req = createRequire(import.meta.url);
      return req('sharp');
    } catch {
      console.error('Dependência "sharp" não encontrada. Instale temporariamente com:');
      console.error('  npm install --no-save sharp');
      process.exit(1);
    }
  }
}

async function findOriginal(sourceDir, targetName) {
  const base = path.parse(targetName).name.toLowerCase();
  const entries = await fs.readdir(sourceDir, { withFileTypes: true });
  for (const prefix of ['', 'orig-']) {
    for (const ext of SOURCE_EXTENSIONS) {
      const match = entries.find(
        (e) => e.isFile() && e.name.toLowerCase() === `${prefix}${base}${ext}`
      );
      if (match) return path.join(sourceDir, match.name);
    }
  }
  return null;
}

function computeTargetDimensions(curW, curH, origW, origH, desiredMaxEdge, allowNative) {
  const isLandscape = curW >= curH;
  const origLongEdge = Math.max(origW, origH);
  const curLongEdge = Math.max(curW, curH);

  // Nunca fazer upscale: o lado maior de saída não pode ultrapassar o original
  const maxLongEdge = Math.min(desiredMaxEdge, origLongEdge);
  if (!allowNative && (maxLongEdge <= curLongEdge || maxLongEdge < 1600)) {
    return null;
  }
  if (allowNative && origLongEdge < curLongEdge) {
    return null;
  }

  const ratio = curW / curH;
  let outW;
  let outH;
  if (isLandscape) {
    outW = Math.round(maxLongEdge);
    outH = Math.round(outW / ratio);
  } else {
    outH = Math.round(maxLongEdge);
    outW = Math.round(outH * ratio);
  }

  // Garantir que nenhuma dimensão excede o original (evitar upscale em qualquer eixo)
  if (outW > origW || outH > origH) {
    const scale = Math.min(origW / outW, origH / outH);
    outW = Math.floor(outW * scale);
    outH = Math.floor(outH * scale);
  }

  if (!allowNative && (Math.max(outW, outH) <= curLongEdge || Math.max(outW, outH) < 1600)) {
    return null;
  }

  return { width: outW, height: outH };
}

async function encodeWebpWithLimit(sharp, sourcePath, width, height, startQuality, maxKb) {
  let quality = startQuality;
  let buffer = null;

  while (quality >= 86) {
    // .rotate() aplica a orientação EXIF; omitir .withMetadata() remove EXIF/GPS
    buffer = await sharp(sourcePath)
      .rotate()
      .resize(width, height, {
        fit: 'cover',
        position: 'centre',
        withoutEnlargement: true,
      })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (buffer.length / 1024 <= maxKb || quality === 86) {
      break;
    }
    quality -= 1;
  }

  return { buffer, quality };
}

async function main() {
  const args = parseArgs(process.argv);
  const sharp = await loadSharp();
  sharp.cache(false);
  const sourceDir = path.resolve(args.source);

  const backupDir = args.backup && !args.dryRun
    ? path.join(ROOT, '.image-backups', new Date().toISOString().replace(/[:.]/g, '-'))
    : null;

  const rows = [];
  let totalBeforeKb = 0;
  let totalAfterKb = 0;

  for (const filename of TARGET_FILES) {
    const targetPath = path.join(IMAGES_DIR, filename);
    const curBuf = await fs.readFile(targetPath);
    const curMeta = await sharp(curBuf).metadata();
    const curW = curMeta.width;
    const curH = curMeta.height;
    const curRatio = (curW / curH).toFixed(4);
    const curKb = curBuf.length / 1024;
    totalBeforeKb += curKb;

    const origPath = await findOriginal(sourceDir, filename);
    if (!origPath) {
      totalAfterKb += curKb;
      rows.push({
        file: filename,
        before: `${curW}x${curH}`,
        after: `${curW}x${curH}`,
        ratio: curRatio,
        beforeKb: curKb.toFixed(1),
        afterKb: curKb.toFixed(1),
        quality: '-',
        status: 'Original em falta (intocado)',
      });
      continue;
    }

    // Ler dimensões efetivas após rotação EXIF (orientações 5–8 trocam largura e altura)
    const rawMeta = await sharp(origPath).metadata();
    const swapped = rawMeta.orientation && rawMeta.orientation >= 5;
    const origW = swapped ? rawMeta.height : rawMeta.width;
    const origH = swapped ? rawMeta.width : rawMeta.height;

    const dims = computeTargetDimensions(curW, curH, origW, origH, args.maxEdge, args.allowNative);
    if (!dims) {
      totalAfterKb += curKb;
      rows.push({
        file: filename,
        before: `${curW}x${curH}`,
        after: `${curW}x${curH}`,
        ratio: curRatio,
        beforeKb: curKb.toFixed(1),
        afterKb: curKb.toFixed(1),
        quality: '-',
        status: `Original (${origW}x${origH}) sem resolução >=1600px (sem upscale)`,
      });
      continue;
    }

    // Validar tolerância de proporção (<= 1 px)
    const expectedH = dims.width / (curW / curH);
    const pxDiff = Math.abs(expectedH - dims.height);
    if (pxDiff > 1.0) {
      throw new Error(`Desvio de proporção superior a 1 px em ${filename}: ${pxDiff.toFixed(2)} px`);
    }

    const { buffer, quality } = await encodeWebpWithLimit(
      sharp,
      origPath,
      dims.width,
      dims.height,
      args.quality,
      args.maxKb
    );

    const afterKb = buffer.length / 1024;
    totalAfterKb += afterKb;

    if (!args.dryRun) {
      if (backupDir) {
        await fs.mkdir(backupDir, { recursive: true });
        await fs.copyFile(targetPath, path.join(backupDir, filename));
      }
      await fs.writeFile(targetPath, buffer);
    }

    const afterRatio = (dims.width / dims.height).toFixed(4);
    const note = quality < args.quality ? `Convertido (qualidade reduzida para ${quality})` : 'Convertido';
    rows.push({
      file: filename,
      before: `${curW}x${curH}`,
      after: `${dims.width}x${dims.height}`,
      ratio: `${curRatio} → ${afterRatio}`,
      beforeKb: curKb.toFixed(1),
      afterKb: afterKb.toFixed(1),
      quality: String(quality),
      status: args.dryRun ? `[dry-run] ${note}` : note,
    });
  }

  console.log('\n| Ficheiro | Dimensões (Antes) | Dimensões (Depois) | Proporção | Antes (KB) | Depois (KB) | Qualidade | Estado |');
  console.log('| --- | --- | --- | --- | ---: | ---: | ---: | --- |');
  for (const r of rows) {
    console.log(`| ${r.file} | ${r.before} | ${r.after} | ${r.ratio} | ${r.beforeKb} | ${r.afterKb} | ${r.quality} | ${r.status} |`);
  }
  const deltaKb = totalAfterKb - totalBeforeKb;
  console.log(`\nPeso total: ${totalBeforeKb.toFixed(1)} KB → ${totalAfterKb.toFixed(1)} KB (${deltaKb >= 0 ? '+' : ''}${deltaKb.toFixed(1)} KB)`);
  if (backupDir) {
    console.log(`Backup gravado em: ${path.relative(ROOT, backupDir)}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
