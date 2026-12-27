/**
 * @title Profile row skeleton
 * @description Reserve the space for an avatar, profile details, and an action while a row loads.
 * @tags loading, team
 */
import { Skeleton } from "@/components/ui/skeleton"

export default function ProfileRowSkeleton() {
  return (
    <div role="status" className="w-full max-w-xs">
      <span className="sr-only">Loading member profile</span>
      <div aria-hidden="true" className="flex items-center gap-3">
        <Skeleton className="size-10 shrink-0 rounded-full motion-reduce:animate-none" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <Skeleton className="h-4 w-2/3 motion-reduce:animate-none" />
          <Skeleton className="h-3 w-1/2 motion-reduce:animate-none" />
        </div>
        <Skeleton className="h-7 w-14 shrink-0 motion-reduce:animate-none" />
      </div>
    </div>
  )
}
