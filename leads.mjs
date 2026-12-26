import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
const file = resolve(
  process.env.DATA_DIRECTORY || fileURLToPath(new URL('./private/', import.meta.url)),
  'enquiries.sqlite',
)
if (!existsSync(file)) {
  console.log('[]')
} else {
  const db = new DatabaseSync(file, { readOnly: true })
  console.log(JSON.stringify(db.prepare('SELECT * FROM enquiries ORDER BY id DESC').all(), null, 2))
  db.close()
}
