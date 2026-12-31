import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

function githubPagesSpaPlugin(): Plugin {
  return {
    name: 'github-pages-spa',
    closeBundle() {
      const distDir = path.resolve(import.meta.dirname, 'dist')
      const indexFile = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexFile)) return

      const html = fs.readFileSync(indexFile, 'utf8')
      fs.writeFileSync(path.join(distDir, '404.html'), html)

      const dataSource = fs.readFileSync(
        path.resolve(import.meta.dirname, 'src/data/portfolioData.ts'),
        'utf8'
      )
      const caseStudiesBlock = dataSource.split('export const EXPERIENCE_LIST')[0] ?? ''
      const projectIds = [...caseStudiesBlock.matchAll(/^\s{4}id:\s*'([^']+)'/gm)].map(
        (match) => match[1]
      )

      for (const id of projectIds) {
        const routeDir = path.join(distDir, 'work', id)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), html)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), githubPagesSpaPlugin()],
})
