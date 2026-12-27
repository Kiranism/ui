/**
 * @title Group with a leading select
 * @description Choose the protocol before entering an address.
 * @tags form, controls
 */
"use client"

import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectItem,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const protocols = [
  { label: "https://", value: "https" },
  { label: "http://", value: "http" },
  { label: "ftp://", value: "ftp" },
  { label: "sftp://", value: "sftp" },
]

export default function Particle() {
  return (
    <ButtonGroup aria-label="URL input">
      <Select defaultValue="https" items={protocols}>
        <SelectTrigger aria-label="Protocol" className="min-w-none w-fit">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {protocols.map(({ label, value }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <ButtonGroupSeparator />
      <Input aria-label="IP address" placeholder="192.168.1.1" type="text" />
    </ButtonGroup>
  )
}
