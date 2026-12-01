const fs = require('node:fs');
const path = require('node:path');
const { gunzipSync } = require('node:zlib');
const { createHash } = require('node:crypto');

const data = `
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
`;

try {
  const archive = Buffer.from(
    data.replace(/\s/g, ''),
    'base64',
  );

  const checksum = createHash('sha256')
    .update(archive)
    .digest('hex');

  if (
    checksum !==
    '92d03147104f2eeb177b8b2f8f887a16cc1b3b08af7f39044168e4565c519007'
  ) {
    throw new Error(
      'Kode gambar tersalin tidak lengkap. Salin ulang seluruh blok kode.',
    );
  }

  const images = JSON.parse(
    gunzipSync(archive).toString('utf8'),
  );

  const folder = path.resolve(
    __dirname,
    '..',
    'public',
    'products',
  );

  fs.mkdirSync(folder, { recursive: true });

  let created = 0;

  for (const [filename, content] of Object.entries(images)) {
    const destination = path.join(folder, filename);

    if (fs.existsSync(destination)) {
      console.log('Sudah ada:', filename);
      continue;
    }

    fs.writeFileSync(destination, content, 'utf8');
    console.log('Dibuat:', filename);
    created++;
  }

  console.log(
    `\nSelesai. ${created} gambar dibuat di public/products/.`,
  );
} catch (error) {
  console.error('Gagal:', error.message);
  process.exitCode = 1;
}