// Fail before publishing a build containing a Git LFS pointer or a truncated GLB.
const fs = require('node:fs')
const path = require('node:path')
const assets = path.resolve(__dirname, '../assets')
const models = 'cell door foundry gen k_cliff k_rock monitor panels pod suit wall'
const images = [
  'array cloud core earth grove ship',
  'k_ark k_cracks k_cracks_nor_gl k_gale k_rift k_salt k_salt_nor_gl k_shore k_vault',
  'metal_grate_rusty_Diffuse metal_grate_rusty_nor_gl metal_grate_rusty_Rough',
  'rusty_metal_04_Diffuse rusty_metal_04_nor_gl rusty_metal_04_Rough'
].join(' ')
const names = [
  ...models.split(' ').map(name => name + '.glb'),
  ...images.split(' ').map(name => name + '.jpg')
]
const files = new Set(fs.readdirSync(assets))
for (const name of names) {
  if (!files.has(name)) throw Error('Missing web/assets/' + name + ' — check spelling and case')
  const bytes = fs.readFileSync(path.join(assets, name))
  const valid = name.endsWith('.glb')
    ? bytes.length >= 20 && bytes.toString('ascii', 0, 4) === 'glTF' &&
      bytes.readUInt32LE(4) === 2 && bytes.readUInt32LE(8) === bytes.length
    : bytes.length > 4 && bytes.readUInt16BE(0) === 0xffd8 &&
      bytes.readUInt16BE(bytes.length - 2) === 0xffd9
  if (!valid) throw Error('Invalid web/assets/' + name + ' — run git lfs pull from the repository root')
}
console.log('Web assets verified:', names.length)
