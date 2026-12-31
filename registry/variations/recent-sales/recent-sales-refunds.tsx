/**
 * @title Payments and refunds
 * @description Distinguish refunds with signed amounts and calculate net receipts for the list.
 * @tags dashboard, payments, currency
 */
import { RecentSales } from "@/registry/components/recent-sales"

const transactions = [
  { name: "Nina Shah", email: "nina@example.com", amount: 240 },
  { name: "Daniel Reed", email: "daniel@example.com", amount: -49 },
  { name: "Emi Mori", email: "emi@example.com", amount: 128 },
]
const usd = new Intl.NumberFormat("en-US", {
  currency: "USD",
  style: "currency",
  signDisplay: "exceptZero",
})
export default function RecentSalesRefunds() {
  return (
    <RecentSales
      className="w-full max-w-md"
      title="Transactions"
      description={
        "Net receipts " +
        usd.format(transactions.reduce((sum, t) => sum + t.amount, 0))
      }
      sales={transactions.map((t) => ({
        ...t,
        amount: (
          <span className={t.amount < 0 ? "text-destructive" : undefined}>
            {usd.format(t.amount)}
            {t.amount < 0 && (
              <span className="block text-end text-xs">Refund</span>
            )}
          </span>
        ),
      }))}
    />
  )
}
