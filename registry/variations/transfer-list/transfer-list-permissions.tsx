/**
 * @title Permissions
 * @description Grant or revoke scopes for an API key with a button per row or by dragging, with a count on each side.
 * @tags settings, api
 */
"use client"

import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"

import {
  TransferList,
  TransferListBoard,
  TransferListItem,
  TransferListList,
  TransferListMove,
} from "@/registry/components/transfer-list"

type Scope = { id: string; description: string }

const initial: Record<string, Scope[]> = {
  available: [
    { id: "invoices:write", description: "Create and void invoices" },
    { id: "customers:write", description: "Edit customer records" },
    { id: "webhooks:manage", description: "Add and remove endpoints" },
  ],
  granted: [
    { id: "invoices:read", description: "Read invoices" },
    { id: "customers:read", description: "Read customer records" },
  ],
}

export default function TransferListPermissionsVariation() {
  const [scopes, setScopes] = React.useState(initial)
  return (
    <TransferList
      value={scopes}
      onValueChange={setScopes}
      getItemValue={(scope) => scope.id}
      listLabels={{ available: "Available scopes", granted: "Granted scopes" }}
    >
      <TransferListBoard<Scope>
        aria-label="API key scopes"
        className="w-full max-w-2xl"
      >
        {(lists) =>
          Object.entries(lists).map(([list, items]) => {
            const granted = list === "granted"
            return (
              <div key={list} className="flex flex-col gap-1.5">
                <span
                  id={`scopes-${list}`}
                  className="px-1 text-xs font-medium text-muted-foreground"
                >
                  {granted ? "Granted" : "Available"} ({items.length})
                </span>
                <TransferListList
                  value={list}
                  aria-labelledby={`scopes-${list}`}
                  className="min-h-48"
                >
                  {items.map((scope) => (
                    <TransferListItem key={scope.id} value={scope.id}>
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate font-mono text-xs">
                          {scope.id}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {scope.description}
                        </span>
                      </span>
                      <TransferListMove
                        to={granted ? "available" : "granted"}
                        aria-label={
                          granted ? `Revoke ${scope.id}` : `Grant ${scope.id}`
                        }
                      >
                        {granted ? <MinusIcon /> : <PlusIcon />}
                      </TransferListMove>
                    </TransferListItem>
                  ))}
                </TransferListList>
              </div>
            )
          })
        }
      </TransferListBoard>
    </TransferList>
  )
}
