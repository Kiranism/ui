/**
 * @title Monthly goal
 * @description Show how many signups are still needed and cap the progress bar at the target.
 * @tags dashboard, progress, goal
 */
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { StatCard } from "@/registry/components/stat-card"

export default function StatCardGoal() {
  const signups = 1840
  const goal = 2500
  const format = new Intl.NumberFormat("en-US")
  return (
    <StatCard
      className="w-full max-w-sm"
      label="New signups"
      value={format.format(signups)}
      summary={
        signups >= goal
          ? "Monthly goal reached"
          : format.format(goal - signups) + " more to reach the goal"
      }
      description={
        <Progress value={Math.min(signups, goal)} max={goal} className="gap-2">
          <ProgressLabel>Target of {format.format(goal)}</ProgressLabel>
          <ProgressValue />
        </Progress>
      }
    />
  )
}
