import { testSets } from './questions'
import { pdfTestSets } from './pdfDataset'
import type { TestSet } from './questions'

export const allTestSets: TestSet[] = [...testSets, ...pdfTestSets]
export type { TestSet }
