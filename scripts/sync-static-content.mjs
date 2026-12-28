/**
 * Çalışan API'deki güncel içeriği ve yüklenen görselleri statik pakete aktarır.
 *
 * Kullanım:
 *   API_URL=http://localhost:3001/api ADMIN_API_KEY=local-dev-key npm run sync-content
 *
 * Çıktılar:
 *   - src/data/static-content.json
 *   - public/uploads/*
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const apiBase = (process.env.API_URL || 'http://localhost:3001/api').replace(/\/+$/, '')
const adminKey = process.env.ADMIN_API_KEY || 'local-dev-key'
const apiOrigin = new URL(apiBase).origin

const collectionEndpoints = ['projects', 'services', 'news', 'references']

async function getJson(pathname) {
  const response = await fetch(`${apiBase}${pathname}`, {
    headers: { 'x-admin-key': adminKey },
  })
  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new Error(`GET ${pathname} başarısız (${response.status}): ${text.slice(0, 200)}`)
  }
  return response.json()
}

async function main() {
  console.log(`Statik içerik ${apiBase} adresinden alınıyor...`)

  const site = await getJson('/site')
  const pageSummaries = await getJson('/pages?status=all')
  const pages = await Promise.all(
    pageSummaries.map((page) =>
      getJson(`/pages/${encodeURIComponent(page.slug)}?status=all`),
    ),
  )

  const collections = {}
  for (const endpoint of collectionEndpoints) {
    collections[endpoint] = await getJson(`/${endpoint}?status=all&limit=100`)
  }

  const uploadList = await getJson('/uploads')
  const uploadsDir = path.join(rootDir, 'public', 'uploads')
  await fs.mkdir(uploadsDir, { recursive: true })

  const uploads = []
  for (const item of uploadList) {
    const fileName = path.basename(item.name)
    const response = await fetch(`${apiOrigin}/uploads/${encodeURIComponent(fileName)}`)
    if (!response.ok) {
      console.warn(`Uyarı: ${fileName} indirilemedi (${response.status}), atlanıyor.`)
      continue
    }
    const buffer = Buffer.from(await response.arrayBuffer())
    await fs.writeFile(path.join(uploadsDir, fileName), buffer)
    uploads.push({
      name: fileName,
      url: `/uploads/${fileName}`,
      size: buffer.length,
      createdAt: item.createdAt,
    })
  }

  const snapshot = {
    version: 1,
    generatedAt: new Date().toISOString(),
    source: apiBase,
    site,
    pages,
    collections,
    uploads,
  }

  const dataDir = path.join(rootDir, 'src', 'data')
  await fs.mkdir(dataDir, { recursive: true })
  await fs.writeFile(
    path.join(dataDir, 'static-content.json'),
    `${JSON.stringify(snapshot, null, 2)}\n`,
  )

  console.log(
    `Tamamlandı: ${pages.length} sayfa, ` +
      collectionEndpoints.map((key) => `${collections[key].length} ${key}`).join(', ') +
      `, ${uploads.length} görsel.`,
  )
}

main().catch((error) => {
  console.error('Statik içerik aktarımı başarısız:', error.message)
  process.exit(1)
})
