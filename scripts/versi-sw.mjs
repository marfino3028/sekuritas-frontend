// Menanamkan versi build ke sw.js supaya cache lama dibuang setiap kali situs dipasang ulang
import { readFileSync, writeFileSync } from 'node:fs'
const berkas = '.output/public/sw.js'
let versi = String(Date.now())
try { versi = JSON.parse(readFileSync('.output/public/_nuxt/builds/latest.json', 'utf8')).id } catch { /* pakai waktu */ }
writeFileSync(berkas, readFileSync(berkas, 'utf8').replace('__VERSI__', versi))
console.log('sw.js versi', versi)
