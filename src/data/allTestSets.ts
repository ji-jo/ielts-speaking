import { testSets } from './questions'
import { datasetTestSets } from './buildDatasetTestSets'
import { pdfTestSets } from './pdfDataset'
import type { TestSet } from './questions'

export const allTestSets: TestSet[] = [...testSets, ...pdfTestSets, ...datasetTestSets]
export type { TestSet }
