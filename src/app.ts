import { buildApplication, buildCommand, numberParser } from '@stricli/core'
import { description, version } from '@/../package.json'
import { OUTPUT_BASE_DIR } from '@/constants'

const command = buildCommand({
  loader: async () => import('./impl'),
  parameters: {
    positional: {
      kind: 'array',
      parameter: {
        brief:
          'List of document urls to scrape from Temple Digital Collections (e.g., "https://digital.library.temple.edu/digital/collection/p16002coll24/id/1558")',
        parse: String,
      },
    },
    flags: {
      outDir: {
        kind: 'parsed',
        brief: `Output directory. Default to "${OUTPUT_BASE_DIR}/<document-name>"`,
        parse: String,
        optional: true,
      },
      height: {
        kind: 'parsed',
        brief: 'Image height in pixels. Default to full size',
        parse: numberParser,
        optional: true,
      },
      width: {
        kind: 'parsed',
        brief: 'Image width in pixels. Default to full size',
        parse: numberParser,
        optional: true,
      },
      toPdf: {
        kind: 'boolean',
        brief: 'Convert downloaded images to a single PDF file',
        optional: true,
      },
      ignoreCompleted: {
        kind: 'boolean',
        brief:
          'Skip downloading if all images already exist in the output directory, or PDF already exists if --toPdf is set',
        optional: true,
      },
      overwrite: {
        kind: 'boolean',
        brief:
          'Overwrite existing files if they already exist in the output directory',
        optional: true,
      },
      fromFile: {
        kind: 'parsed',
        brief:
          'Path to a text file containing a list of document urls to scrape from Temple Digital Collections (one url per line)',
        parse: String,
        optional: true,
      },
    },
  },
  docs: {
    brief: description,
  },
})

export const app = buildApplication(command, {
  name: 'temple-edu-scraper',
  versionInfo: {
    currentVersion: version,
  },
})
