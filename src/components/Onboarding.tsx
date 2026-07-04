import { useState } from 'react'
import { Mic, Hand, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import type { TestSet } from '@/data/questions'
import type { TestSettings } from '@/components/TestFlow'

const PRESETS: { label: string; prepSeconds: number; speakSeconds: number }[] = [
  { label: 'Standard (1 / 2 min)', prepSeconds: 60, speakSeconds: 120 },
  { label: 'Relaxed (2 / 3 min)', prepSeconds: 120, speakSeconds: 180 },
  { label: 'Quick (30s / 1 min)', prepSeconds: 30, speakSeconds: 60 },
]

export function Onboarding({
  testSet,
  onBegin,
  onCancel,
}: {
  testSet: TestSet
  onBegin: (settings: TestSettings) => void
  onCancel: () => void
}) {
  const [prepMinutes, setPrepMinutes] = useState(1)
  const [speakMinutes, setSpeakMinutes] = useState(2)
  const [recordingMode, setRecordingMode] = useState<TestSettings['recordingMode']>('manual')

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setPrepMinutes(p.prepSeconds / 60)
    setSpeakMinutes(p.speakSeconds / 60)
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6 py-10">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onCancel}
              aria-label="Back to home"
              className="-ml-2"
            >
              <ArrowLeft className="size-4" />
            </Button>
            Set up: {testSet.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label>How do you want to practise speaking?</Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRecordingMode('manual')}
                className={cn(
                  'flex flex-col items-center gap-1.5 rounded-lg border p-3 text-sm transition-colors',
                  recordingMode === 'manual'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:bg-muted/50',
                )}
              >
                <Hand className="size-5" />
                <span className="font-medium">Manual (no mic)</span>
                <span className="text-xs text-muted-foreground">
                  Just a start/stop timer — no microphone access requested.
                </span>
              </button>
              <button
                type="button"
                onClick={() => setRecordingMode('mic')}
                className={cn(
                  'flex flex-col items-center gap-1.5 rounded-lg border p-3 text-sm transition-colors',
                  recordingMode === 'mic'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:bg-muted/50',
                )}
              >
                <Mic className="size-5" />
                <span className="font-medium">Microphone recording</span>
                <span className="text-xs text-muted-foreground">
                  Record your voice and play it back to self-review.
                </span>
              </button>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Choose how much time you want for Part 2 preparation and speaking. Part 1 and Part 3
            have no fixed timer — you move on whenever you're ready.
          </p>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <Button key={p.label} variant="outline" size="sm" onClick={() => applyPreset(p)}>
                {p.label}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="prep-time">Prep time (minutes)</Label>
              <Input
                id="prep-time"
                type="number"
                min={0}
                max={10}
                step={0.5}
                value={prepMinutes}
                onChange={(e) => setPrepMinutes(Number(e.target.value))}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="speak-time">Speaking time (minutes)</Label>
              <Input
                id="speak-time"
                type="number"
                min={0.5}
                max={10}
                step={0.5}
                value={speakMinutes}
                onChange={(e) => setSpeakMinutes(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
            <Button
              onClick={() =>
                onBegin({
                  prepSeconds: Math.max(1, Math.round(prepMinutes * 60)),
                  speakSeconds: Math.max(1, Math.round(speakMinutes * 60)),
                  recordingMode,
                })
              }
            >
              Begin test
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
