import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

const templatePath = path.join(distDir, 'index.html')
const template = fs.readFileSync(templatePath, 'utf-8')

const entryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
const { render } = await import(entryUrl)
const { html } = render()

const outputHtml = template.replace('<!--app-html-->', html)
fs.writeFileSync(templatePath, outputHtml, 'utf-8')

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log('SSG prerender complete: dist/index.html populated.')
