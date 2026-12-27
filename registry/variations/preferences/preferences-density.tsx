/**
 * @title Table density
 * @description Compact, comfortable or spacious rows, saved per browser.
 * @tags dashboard, table, settings
 */
"use client"

import {
  createLocalStorage,
  createPreference,
  PreferenceSegmentedControl,
  Preferences,
} from "@/registry/components/preferences"

const density = createPreference({
  values: ["compact", "comfortable", "spacious"],
  defaultValue: "comfortable",
  attribute: "data-density",
  storage: createLocalStorage("kiranism-table-density"),
})

const invoices = [
  {
    id: "INV-1042",
    customer: "Northwind",
    amount: "$4,800.00",
    status: "Paid",
  },
  {
    id: "INV-1043",
    customer: "Acme Robotics",
    amount: "$1,250.00",
    status: "Open",
  },
  {
    id: "INV-1044",
    customer: "Cobalt Health",
    amount: "$9,900.00",
    status: "Overdue",
  },
  {
    id: "INV-1045",
    customer: "Juniper Labs",
    amount: "$620.00",
    status: "Paid",
  },
]

const cell =
  "px-3 py-2 in-data-[density=compact]:py-1 in-data-[density=spacious]:py-3.5"

export default function PreferencesDensity() {
  return (
    <Preferences preferences={[density]}>
      <div className="flex w-full max-w-lg flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium">Invoices</span>
          <PreferenceSegmentedControl
            aria-label="Row density"
            size="sm"
            preference={density}
            options={[
              { value: "compact", label: "Compact" },
              { value: "comfortable", label: "Comfortable" },
              { value: "spacious", label: "Spacious" },
            ]}
          />
        </div>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="border-b text-xs text-muted-foreground">
              <tr>
                <th scope="col" className={`${cell} text-start font-medium`}>
                  Invoice
                </th>
                <th scope="col" className={`${cell} text-start font-medium`}>
                  Customer
                </th>
                <th scope="col" className={`${cell} text-end font-medium`}>
                  Amount
                </th>
                <th scope="col" className={`${cell} text-start font-medium`}>
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className={`${cell} font-mono text-xs`}>{invoice.id}</td>
                  <td className={cell}>{invoice.customer}</td>
                  <td className={`${cell} text-end tabular-nums`}>
                    {invoice.amount}
                  </td>
                  <td className={`${cell} text-muted-foreground`}>
                    {invoice.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Preferences>
  )
}
