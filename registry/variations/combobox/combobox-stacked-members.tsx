/**
 * @title Combobox with stacked member chips
 * @description Show selected members as separate removable rows with responsibility and weight.
 * @tags form, team
 */
"use client"

import { MemberPicker } from "@/registry/components/member-picker"

export default function MemberPickerExample() {
  return <MemberPicker layout="stacked" />
}
