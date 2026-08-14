import fs from 'fs';

async function downloadDirectPng(url, outputPath) {
  try {
    const res = await fetch(url);
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(outputPath, buffer);
    console.log(`Saved ${buffer.length} bytes to ${outputPath}`);
  } catch (err) {
    console.error(`Error downloading ${url}:`, err);
  }
}

async function run() {
  await downloadDirectPng('https://i.ibb.co/HDq2vx90/image.png', 'c:/Users/Guilh/OneDrive/Documentos/bday-da-liz/public/images/liz-child.jpg');
  await downloadDirectPng('https://i.ibb.co/ZpzwvF6N/image.png', 'c:/Users/Guilh/OneDrive/Documentos/bday-da-liz/public/images/liz-now.jpg');
}

run();
