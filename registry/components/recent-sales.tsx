import * as React from "react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type Sale = {
  id?: string
  name: string
  email: string
  /** Already formatted, e.g. "+$1,999.00". */
  amount: React.ReactNode
  avatar?: string
}

type RecentSalesProps = Omit<React.ComponentProps<typeof Card>, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  sales: Sale[]
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

function RecentSales({
  title = "Recent sales",
  description,
  action,
  sales,
  className,
  ...props
}: RecentSalesProps) {
  return (
    <Card data-slot="recent-sales" className={cn(className)} {...props}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-6">
          {sales.map((sale) => (
            <li key={sale.id ?? sale.email} className="flex items-center gap-4">
              <Avatar>
                {sale.avatar && <AvatarImage src={sale.avatar} alt="" />}
                <AvatarFallback>{initials(sale.name)}</AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="truncate leading-none font-medium">{sale.name}</p>
                <p className="truncate text-muted-foreground">{sale.email}</p>
              </div>
              <div className="font-medium tabular-nums">{sale.amount}</div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

export { RecentSales, type RecentSalesProps, type Sale }
