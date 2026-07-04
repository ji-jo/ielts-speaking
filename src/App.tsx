import { useState } from 'react'
import { Mic2, ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { TestFlow, type TestSettings } from '@/components/TestFlow'
import { Onboarding } from '@/components/Onboarding'
import { allTestSets } from '@/data/allTestSets'
import { iconForTestSet, accentForIndex } from '@/lib/testSetVisuals'
import { cn } from '@/lib/utils'

type Screen =
  | { view: 'home' }
  | { view: 'onboarding'; testId: string }
  | { view: 'test'; testId: string; settings: TestSettings }

function App() {
  const [screen, setScreen] = useState<Screen>({ view: 'home' })

  const testId = screen.view === 'home' ? null : screen.testId
  const selectedTest = allTestSets.find((t) => t.id === testId) ?? null

  if (screen.view === 'onboarding' && selectedTest) {
    return (
      <div className="min-h-svh bg-background px-4">
        <Onboarding
          testSet={selectedTest}
          onCancel={() => setScreen({ view: 'home' })}
          onBegin={(settings) => setScreen({ view: 'test', testId: selectedTest.id, settings })}
        />
      </div>
    )
  }

  if (screen.view === 'test' && selectedTest) {
    return (
      <div className="min-h-svh bg-background px-4">
        <TestFlow
          testSet={selectedTest}
          settings={screen.settings}
          onExit={() => setScreen({ view: 'home' })}
        />
      </div>
    )
  }

  return (
    <div className="mx-auto min-h-svh max-w-6xl px-4 py-12">
      <div className="mb-10 flex flex-col items-center gap-2 text-center">
        <Mic2 className="size-10 text-primary" />
        <h1 className="font-heading text-4xl font-normal">IELTS Speaking Practice</h1>
        <p className="text-muted-foreground">
          Choose a topic to start a mock speaking test with Parts 1, 2 and 3.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {allTestSets.map((t, i) => {
          const Icon = iconForTestSet(t.title)
          const accent = accentForIndex(i)
          return (
            <Card
              key={t.id}
              onClick={() => setScreen({ view: 'onboarding', testId: t.id })}
              className={cn(
                'group cursor-pointer gap-2.5 overflow-hidden p-4 transition-shadow hover:shadow-md',
              )}
            >
              <div className="flex items-center gap-2.5">
                <div className={cn('flex size-9 shrink-0 items-center justify-center rounded-lg', accent)}>
                  <Icon className="size-4.5" />
                </div>
                <h3 className="text-lg leading-tight font-medium">{t.title}</h3>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {t.part1.length} intro · 1 cue card · {t.part3.length} discussion
                </p>
                <div className="flex shrink-0 items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Start <ArrowRight className="size-4" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default App
