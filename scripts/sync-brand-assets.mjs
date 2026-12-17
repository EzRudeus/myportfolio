import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import brandAssets from "../data/site-config.json" with { type: "json" };

const root = process.cwd();

async function downloadAsset(asset) {
  if (!asset.sourceUrl || !asset.downloadTo) {
    return { status: "skipped", target: asset.downloadTo ?? asset.name ?? asset.label };
  }

  const response = await fetch(asset.sourceUrl);
  if (!response.ok) {
    throw new Error(`Failed to download ${asset.sourceUrl}: ${response.status}`);
  }

  const outputPath = path.join(root, asset.downloadTo);
  await fs.mkdir(path.dirname(outputPath), { recursive: true });

  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(outputPath, buffer);

  return { status: "downloaded", target: asset.downloadTo };
}

async function run() {
  const assets = brandAssets.socialPlatforms;

  const results = [];
  for (const asset of assets) {
    results.push(await downloadAsset(asset));
  }

  for (const result of results) {
    console.log(`${result.status}: ${result.target}`);
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
