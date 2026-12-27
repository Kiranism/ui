/**
 * @title Combobox with divided member chips
 * @description Group selected members into a divided list with individual remove actions.
 * @tags form, team
 */
"use client"

import { MemberPicker } from "@/registry/components/member-picker"

export default function MemberPickerExample() {
  return <MemberPicker layout="divided" />
}
