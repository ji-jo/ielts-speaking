import raw from './hfRaw.json'
import type { QA, TestSet } from './questions'

interface RawRow {
  instruction: string
  response: string
}

const CLUSTER_SIZE = 4
const MAX_GENERATED_SETS = 12

function titleFromCueCard(instruction: string) {
  const stripped = instruction.replace(/^describe\s+/i, '').replace(/\.$/, '')
  const capitalized = stripped.charAt(0).toUpperCase() + stripped.slice(1)
  return capitalized.length > 48 ? `${capitalized.slice(0, 45)}...` : capitalized
}

function buildDatasetTestSets(): TestSet[] {
  const rows = raw as RawRow[]

  const cueCardRows = rows.filter((r) => /^describe\s/i.test(r.instruction))
  const shortAnswerRows = rows.filter((r) => !/^describe\s/i.test(r.instruction))

  const clusters: QA[][] = []
  for (let i = 0; i < shortAnswerRows.length; i += CLUSTER_SIZE) {
    clusters.push(
      shortAnswerRows.slice(i, i + CLUSTER_SIZE).map((r) => ({
        question: r.instruction,
        modelAnswer: r.response,
      })),
    )
  }

  if (clusters.length === 0 || cueCardRows.length === 0) return []

  const generatedCount = Math.min(MAX_GENERATED_SETS, cueCardRows.length)
  const sets: TestSet[] = []

  for (let i = 0; i < generatedCount; i++) {
    const cueCardRow = cueCardRows[i]
    const part1 = clusters[i % clusters.length]
    const part3 = clusters[(i + 1) % clusters.length]

    sets.push({
      id: `hf-${i}`,
      title: titleFromCueCard(cueCardRow.instruction),
      part1,
      part2: {
        topic: cueCardRow.instruction.replace(/\.$/, ''),
        prompt: 'You should say:',
        bulletPoints: [],
        closingLine: 'and explain how you feel about it.',
        modelAnswer: cueCardRow.response,
      },
      part3,
    })
  }

  return sets
}

export const datasetTestSets = buildDatasetTestSets()
