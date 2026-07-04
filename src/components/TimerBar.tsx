import { Progress } from '@/components/ui/progress'
import { formatTime } from '@/hooks/useTimer'

export function TimerBar({
  secondsLeft,
  progress,
}: {
  secondsLeft: number
  progress: number
}) {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-1">
      <span className="font-mono text-2xl tabular-nums">{formatTime(secondsLeft)}</span>
      <Progress value={progress} className="w-full" />
    </div>
  )
}
