#!/usr/bin/env node
/**
 * Fetch, clean, dedupe Indian PIN & Location data from India Post API
 * Usage: node scripts/fetch-location-data.js 284001 208001 474001 462001 492001 110001
 */
const fs = require('fs');
const path = require('path');

const PINS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['284001', '284205', '208001', '282001', '226001', '474001', '462001', '452001', '482001', '492001', '495001', '110001', '302001', '400001', '800001'];

async function run() {
  const results = [];
  const seen = new Set();

  for (const pin of PINS) {
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const json = await res.json();
      if (Array.isArray(json) && json[0]?.Status === 'Success' && Array.isArray(json[0].PostOffice)) {
        for (const po of json[0].PostOffice) {
          const key = `${pin}|${po.State}|${po.District}|${po.Name}`;
          if (seen.has(key)) continue;
          seen.add(key);
          results.push({
            pin,
            state: po.State || '',
            district: po.District || '',
            city: po.Region || po.Division || po.District || '',
            tahsil: po.Block || po.Taluk || po.District || '',
            gram: po.Name || ''
          });
        }
      }
    } catch (err) {
      console.error(`Failed PIN ${pin}:`, err.message);
    }
  }

  const outDir = path.join(__dirname, '..', 'data', 'location');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'locations.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log(`Saved ${results.length} deduplicated location records to ${outPath}`);
}

run();
