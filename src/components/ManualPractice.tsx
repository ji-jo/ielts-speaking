import { Play, Square } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useStopwatch } from '@/hooks/useStopwatch'

export function ManualPractice({ onStart }: { onStart?: () => void } = {}) {
  const watch = useStopwatch()

  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        onClick={() => {
          if (!watch.isRunning) onStart?.()
          watch.toggle()
        }}
        variant={watch.isRunning ? 'destructive' : 'default'}
      >
        {watch.isRunning ? (
          <>
            <Square className="mr-1 size-4" />
            Stop speaking
          </>
        ) : (
          <>
            <Play className="mr-1 size-4" />
            {watch.secondsElapsed > 0 ? 'Speak again' : 'Start speaking'}
          </>
        )}
      </Button>
      {watch.secondsElapsed > 0 && (
        <p className="font-mono text-base text-muted-foreground">
          Time spoken: {watch.label}
        </p>
      )}
      <p className="text-xs text-muted-foreground">No microphone access is used in manual mode.</p>
    </div>
  )
}
