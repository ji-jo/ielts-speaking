import { Mic, Square, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRecorder } from '@/hooks/useRecorder'

export function Recorder({
  onStart,
  initialUrl,
  onRecorded,
}: {
  onStart?: () => void
  initialUrl?: string
  onRecorded?: (url: string) => void
} = {}) {
  const { isRecording, audioUrl, error, start, stop, reset } = useRecorder({
    initialUrl,
    onRecorded,
  })

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        {!isRecording ? (
          <Button
            onClick={() => {
              onStart?.()
              start()
            }}
            variant={audioUrl ? 'outline' : 'default'}
          >
            <Mic className="mr-1 size-4" />
            {audioUrl ? 'Record again' : 'Start recording'}
          </Button>
        ) : (
          <Button onClick={stop} variant="destructive">
            <Square className="mr-1 size-4" />
            Stop
          </Button>
        )}
        {audioUrl && !isRecording && (
          <Button onClick={reset} variant="ghost" size="icon" aria-label="Clear recording">
            <RotateCcw className="size-4" />
          </Button>
        )}
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      {audioUrl && (
        <audio controls src={audioUrl} className="w-full max-w-sm">
          <track kind="captions" />
        </audio>
      )}
    </div>
  )
}
