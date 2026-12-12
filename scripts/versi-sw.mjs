// Dijalankan setelah `nuxt generate`: menanam id build ke sw.js supaya cache lama dibuang tiap rilis.
import { readFileSync, writeFileSync } from 'node:fs'

const dir = new URL('../.output/public/', import.meta.url)
const { id } = JSON.parse(readFileSync(new URL('_nuxt/builds/latest.json', dir), 'utf8'))
const sw = new URL('sw.js', dir)
const isi = readFileSync(sw, 'utf8')
if (!isi.includes('__VERSI__')) throw new Error('sw.js tidak punya penanda __VERSI__')
writeFileSync(sw, isi.replaceAll('__VERSI__', id.slice(0, 8)))
console.log('sw.js versi', id.slice(0, 8))
