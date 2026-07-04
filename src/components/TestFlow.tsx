import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowLeft, CheckCircle2, Play, Pause } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Recorder } from '@/components/Recorder'
import { ManualPractice } from '@/components/ManualPractice'
import { TimerBar } from '@/components/TimerBar'
import { useTimer, formatTime } from '@/hooks/useTimer'
import { useStopwatch } from '@/hooks/useStopwatch'
import type { QA, TestSet } from '@/data/questions'

type Stage = 'part1' | 'part2-prep' | 'part2-speak' | 'part3' | 'done'

function moduleIdFor(stage: Stage, questionIndex: number): string | null {
  if (stage === 'part1') return `part1-${questionIndex}`
  if (stage === 'part2-speak') return 'part2-speak'
  if (stage === 'part3') return `part3-${questionIndex}`
  return null
}

export interface TestSettings {
  prepSeconds: number
  speakSeconds: number
  recordingMode: 'mic' | 'manual'
}

function SpeakingInput({
  recordingMode,
  id,
  onStart,
  recordedUrl,
  onRecorded,
}: {
  recordingMode: 'mic' | 'manual'
  id: string
  onStart: () => void
  recordedUrl?: string
  onRecorded: (url: string) => void
}) {
  return recordingMode === 'mic' ? (
    <Recorder key={id} onStart={onStart} initialUrl={recordedUrl} onRecorded={onRecorded} />
  ) : (
    <ManualPractice key={id} onStart={onStart} />
  )
}

export function TestFlow({
  testSet,
  settings,
  onExit,
}: {
  testSet: TestSet
  settings: TestSettings
  onExit: () => void
}) {
  const [stage, setStage] = useState<Stage>('part1')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [recordings, setRecordings] = useState<Record<string, string>>({})
  const [moduleTimes, setModuleTimes] = useState<Record<string, number>>({})
  const stopwatch = useStopwatch()

  const recordItem = (id: string) => (url: string) =>
    setRecordings((prev) => ({ ...prev, [id]: url }))

  const moduleEnteredAtRef = useRef(Date.now())
  useEffect(() => {
    const id = moduleIdFor(stage, questionIndex)
    moduleEnteredAtRef.current = Date.now()
    if (!id) return
    return () => {
      const elapsed = (Date.now() - moduleEnteredAtRef.current) / 1000
      setModuleTimes((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + elapsed }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, questionIndex])

  const goNext = () => {
    if (stage === 'part1') {
      if (questionIndex < testSet.part1.length - 1) {
        setQuestionIndex((i) => i + 1)
      } else {
        setQuestionIndex(0)
        setStage('part2-prep')
      }
    } else if (stage === 'part3') {
      if (questionIndex < testSet.part3.length - 1) {
        setQuestionIndex((i) => i + 1)
      } else {
        setStage('done')
        stopwatch.pause()
      }
    }
  }

  const goBack = () => {
    if (stage === 'part1' && questionIndex > 0) {
      setQuestionIndex((i) => i - 1)
    } else if (stage === 'part2-prep') {
      setQuestionIndex(testSet.part1.length - 1)
      setStage('part1')
    } else if (stage === 'part2-speak') {
      setStage('part2-prep')
    } else if (stage === 'part3') {
      if (questionIndex > 0) {
        setQuestionIndex((i) => i - 1)
      } else {
        setStage('part2-speak')
      }
    }
  }

  const summaryItems: { id: string; section: string; text: string }[] = [
    ...testSet.part1.map((qa, i) => ({ id: `part1-${i}`, section: 'Part 1', text: qa.question })),
    { id: 'part2-speak', section: 'Part 2', text: testSet.part2.topic },
    ...testSet.part3.map((qa, i) => ({ id: `part3-${i}`, section: 'Part 3', text: qa.question })),
  ]

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-6 py-6">
      <div className="flex w-full items-center justify-between rounded-md border bg-card px-4 py-2">
        <div className="flex items-center gap-3">
          <Badge variant="secondary">{testSet.title}</Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={stopwatch.toggle}
            aria-label={stopwatch.isRunning ? 'Pause total time' : 'Start total time'}
          >
            {stopwatch.isRunning ? <Pause className="size-4" /> : <Play className="size-4" />}
          </Button>
          <span className="font-mono text-sm tabular-nums text-muted-foreground">
            {stopwatch.label}
          </span>
        </div>
        <Button variant="ghost" size="sm" onClick={onExit}>
          Exit test
        </Button>
      </div>

      {stage === 'part1' && (
        <PartOneOrThree
          label="Part 1 — Introduction"
          qa={testSet.part1[questionIndex]}
          index={questionIndex}
          total={testSet.part1.length}
          recordingMode={settings.recordingMode}
          onNext={goNext}
          onBack={questionIndex > 0 ? goBack : undefined}
          onStart={stopwatch.start}
          recordedUrl={recordings[`part1-${questionIndex}`]}
          onRecorded={recordItem(`part1-${questionIndex}`)}
        />
      )}

      {stage === 'part2-prep' && (
        <Part2Prep
          cueCard={testSet.part2}
          seconds={settings.prepSeconds}
          onDone={() => setStage('part2-speak')}
          onBack={goBack}
          onStart={stopwatch.start}
        />
      )}

      {stage === 'part2-speak' && (
        <Part2Speak
          cueCard={testSet.part2}
          seconds={settings.speakSeconds}
          recordingMode={settings.recordingMode}
          onDone={() => {
            setQuestionIndex(0)
            setStage('part3')
          }}
          onBack={goBack}
          onStart={stopwatch.start}
          recordedUrl={recordings['part2-speak']}
          onRecorded={recordItem('part2-speak')}
        />
      )}

      {stage === 'part3' && (
        <PartOneOrThree
          label="Part 3 — Discussion"
          qa={testSet.part3[questionIndex]}
          index={questionIndex}
          total={testSet.part3.length}
          recordingMode={settings.recordingMode}
          onNext={goNext}
          onBack={goBack}
          onStart={stopwatch.start}
          recordedUrl={recordings[`part3-${questionIndex}`]}
          onRecorded={recordItem(`part3-${questionIndex}`)}
        />
      )}

      {stage === 'done' && (
        <Card className="w-full">
          <CardContent className="flex flex-col items-center gap-4 py-8">
            <div className="flex flex-col items-center gap-3 text-center">
              <CheckCircle2 className="size-10 text-primary" />
              <CardTitle>Mock test complete</CardTitle>
              <p className="text-sm text-muted-foreground">
                Total time: {stopwatch.label} · {testSet.part1.length + 1 + testSet.part3.length}{' '}
                modules covered.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3">
              <Separator />
              <p className="text-sm font-medium">Module summary</p>
              {summaryItems.map((item) => (
                <div key={item.id} className="flex flex-col gap-1.5 rounded-md border p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{item.section}</Badge>
                      <p className="text-sm">{item.text}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {formatTime(Math.round(moduleTimes[item.id] ?? 0))}
                    </span>
                  </div>
                  {recordings[item.id] && (
                    <audio controls src={recordings[item.id]} className="w-full">
                      <track kind="captions" />
                    </audio>
                  )}
                </div>
              ))}
            </div>

            <Button onClick={onExit}>Back to home</Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function ModelAnswerReveal({ modelAnswer }: { modelAnswer?: string }) {
  const [show, setShow] = useState(false)
  if (!modelAnswer) return null
  return (
    <div className="w-full">
      <Button variant="link" size="sm" onClick={() => setShow((s) => !s)}>
        {show ? 'Hide model answer' : 'Show model answer'}
      </Button>
      {show && (
        <p className="rounded-md border bg-muted/30 p-3 text-left text-sm text-muted-foreground">
          {modelAnswer}
        </p>
      )}
    </div>
  )
}

function PartOneOrThree({
  label,
  qa,
  index,
  total,
  recordingMode,
  onNext,
  onBack,
  onStart,
  recordedUrl,
  onRecorded,
}: {
  label: string
  qa: QA
  index: number
  total: number
  recordingMode: 'mic' | 'manual'
  onNext: () => void
  onBack?: () => void
  onStart: () => void
  recordedUrl?: string
  onRecorded: (url: string) => void
}) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-base">
          <span>{label}</span>
          <span className="text-sm font-normal text-muted-foreground">
            {index + 1} / {total}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <p className="font-heading text-center text-2xl font-normal">{qa.question}</p>
        <SpeakingInput
          recordingMode={recordingMode}
          id={`${label}-${index}`}
          onStart={onStart}
          recordedUrl={recordedUrl}
          onRecorded={onRecorded}
        />
        <ModelAnswerReveal modelAnswer={qa.modelAnswer} />
        <Separator />
        <div className="flex gap-2">
          {onBack && (
            <Button onClick={onBack} variant="outline">
              <ArrowLeft className="mr-1 size-4" />
              Back
            </Button>
          )}
          <Button onClick={onNext}>
            {index + 1 < total ? 'Next question' : 'Continue'}
            <ArrowRight className="ml-1 size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function Part2Prep({
  cueCard,
  seconds,
  onDone,
  onBack,
  onStart,
}: {
  cueCard: TestSet['part2']
  seconds: number
  onDone: () => void
  onBack: () => void
  onStart: () => void
}) {
  const timer = useTimer(seconds, onDone)
  const notStarted = !timer.isRunning && timer.secondsLeft === seconds

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-base">Part 2 — Cue Card (preparation)</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <p className="font-heading text-center text-2xl font-normal">{cueCard.topic}</p>
        <div className="w-full rounded-md border bg-muted/30 p-4 text-sm">
          <p>{cueCard.prompt}</p>
          {cueCard.bulletPoints.length > 0 && (
            <ul className="ml-5 list-disc">
              {cueCard.bulletPoints.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          <p className="mt-2">{cueCard.closingLine}</p>
        </div>
        <TimerBar secondsLeft={timer.secondsLeft} progress={timer.progress} />
        <div className="flex gap-2">
          {notStarted ? (
            <Button
              onClick={() => {
                onStart()
                timer.start()
              }}
            >
              <Play className="mr-1 size-4" />
              Start preparation
            </Button>
          ) : (
            <Button onClick={timer.isRunning ? timer.pause : timer.start} variant="outline">
              {timer.isRunning ? (
                <>
                  <Pause className="mr-1 size-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="mr-1 size-4" />
                  Resume
                </>
              )}
            </Button>
          )}
          <Button variant="ghost" onClick={onDone}>
            Skip to speaking
          </Button>
        </div>
        <Button onClick={onBack} variant="outline" size="sm">
          <ArrowLeft className="mr-1 size-4" />
          Back
        </Button>
      </CardContent>
    </Card>
  )
}

function Part2Speak({
  cueCard,
  seconds,
  recordingMode,
  onDone,
  onBack,
  onStart,
  recordedUrl,
  onRecorded,
}: {
  cueCard: TestSet['part2']
  seconds: number
  recordingMode: 'mic' | 'manual'
  onDone: () => void
  onBack: () => void
  onStart: () => void
  recordedUrl?: string
  onRecorded: (url: string) => void
}) {
  const timer = useTimer(seconds, onDone)
  const notStarted = !timer.isRunning && timer.secondsLeft === seconds

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-base">Part 2 — Speak</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <p className="font-heading text-center text-2xl font-normal">{cueCard.topic}</p>
        <TimerBar secondsLeft={timer.secondsLeft} progress={timer.progress} />
        <div className="flex gap-2">
          {notStarted ? (
            <Button
              onClick={() => {
                onStart()
                timer.start()
              }}
            >
              <Play className="mr-1 size-4" />
              Start speaking
            </Button>
          ) : (
            <Button onClick={timer.isRunning ? timer.pause : timer.start} variant="outline">
              {timer.isRunning ? (
                <>
                  <Pause className="mr-1 size-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="mr-1 size-4" />
                  Resume
                </>
              )}
            </Button>
          )}
        </div>
        {recordingMode === 'mic' ? (
          <Recorder onStart={onStart} initialUrl={recordedUrl} onRecorded={onRecorded} />
        ) : (
          <div className="flex flex-col items-center gap-1">
            <p className="font-mono text-base text-muted-foreground">
              Time spoken: {formatTime(seconds - timer.secondsLeft)}
            </p>
            <p className="text-xs text-muted-foreground">
              No microphone access is used in manual mode.
            </p>
          </div>
        )}
        <ModelAnswerReveal modelAnswer={cueCard.modelAnswer} />
        <div className="flex gap-2">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="mr-1 size-4" />
            Back
          </Button>
          <Button variant="outline" onClick={onDone}>
            Finish part 2
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
