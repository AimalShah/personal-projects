import fs from 'fs'
import path from 'path'
import { convertCaseStudy } from '../lib/convert-case-study.ts'

const CASE_STUDIES_DIR = path.join(process.cwd(), '..', 'case-studies')
const DEST_DIR = path.join(process.cwd(), 'content', 'projects')

const FEATURED_PROJECTS = new Set([
  'barterdash',
  'floravelle',
  'mgat',
  'tetrastudio',
  'tower-of-mordoria',
])

function runConversion() {
  console.log('Starting case studies conversion...')

  if (!fs.existsSync(CASE_STUDIES_DIR)) {
    console.error(`Error: Case studies directory not found at: ${CASE_STUDIES_DIR}`)
    process.exit(1)
  }

  // Ensure output directory exists
  fs.mkdirSync(DEST_DIR, { recursive: true })

  const categories = [
    { dir: 'complete', defaultStatus: 'complete' as const, skipNonFeatured: false },
    { dir: 'incomplete', defaultStatus: 'incomplete' as const, skipNonFeatured: false },
    { dir: 'basic', defaultStatus: 'complete' as const, skipNonFeatured: true },
  ]

  let successCount = 0
  let errorCount = 0

  for (const { dir, defaultStatus, skipNonFeatured } of categories) {
    const categoryPath = path.join(CASE_STUDIES_DIR, dir)
    if (!fs.existsSync(categoryPath)) {
      console.warn(`Warning: Category directory not found: ${categoryPath}`)
      continue
    }

    const items = fs.readdirSync(categoryPath)
    for (const item of items) {
      const itemPath = path.join(categoryPath, item)
      const stat = fs.statSync(itemPath)

      if (stat.isDirectory()) {
        const readmePath = path.join(itemPath, 'README.md')
        if (fs.existsSync(readmePath)) {
          const slug = item.toLowerCase()
          const isFeatured = FEATURED_PROJECTS.has(slug)
          if (skipNonFeatured && !isFeatured) {
            continue
          }
          const fileContent = fs.readFileSync(readmePath, 'utf8')

          try {
            const converted = convertCaseStudy(fileContent, item, isFeatured, defaultStatus)
            const destPath = path.join(DEST_DIR, `${slug}.mdx`)
            fs.writeFileSync(destPath, converted, 'utf8')
            console.log(`Converted: ${dir}/${item} -> content/projects/${slug}.mdx (featured: ${isFeatured})`)
            successCount++
          } catch (err: any) {
            console.error(`Failed to convert ${dir}/${item}:`, err.message)
            errorCount++
          }
        }
      }
    }
  }

  console.log(`\nConversion complete! Success: ${successCount}, Failures: ${errorCount}`)
}

runConversion()
