import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { money } from '../lib/format'

const colors = ['#2563eb', '#f59e0b', '#0d9488', '#8b5cf6', '#e11d48', '#64748b', '#0891b2']

export default function MonthlyCharts({ totals, expenseCategories = [] }) {
  const slices = expenseCategories.map(({ category, amount }, index) => ({
    category, amount: Number(amount), fill: colors[index % colors.length],
  }))
  const bars = [
    { label: 'Income', amount: Number(totals.income), color: 'bg-emerald-600' },
    { label: 'Expenses', amount: Number(totals.expenses), color: 'bg-rose-500' },
  ]
  const maximum = Math.max(...bars.map(bar => bar.amount))

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section aria-labelledby="expense-breakdown" className="card min-w-0">
        <h2 id="expense-breakdown" className="text-lg font-semibold">Expenses by category</h2>
        {slices.length ? (
          <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
            <div className="h-44 w-44 shrink-0" aria-hidden="true">
              <ResponsiveContainer>
                <PieChart accessibilityLayer={false}>
                  <Pie data={slices} dataKey="amount" nameKey="category" outerRadius="98%" isAnimationActive={false} />
                  <Tooltip formatter={value => money(value)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <dl className="w-full min-w-0 space-y-3 text-sm">
              {slices.map(({ category, amount, fill }) => (
                <div key={category} className="flex flex-wrap justify-between gap-x-3">
                  <dt className="flex min-w-0 items-center gap-2 [overflow-wrap:anywhere]">
                    <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: fill }} />
                    {category}
                  </dt>
                  <dd className="font-medium tabular-nums">{money(amount)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : (
          <p className="py-10 text-center text-sm text-slate-500">No expenses for this month.</p>
        )}
      </section>
      <section aria-labelledby="monthly-comparison" className="card min-w-0">
        <h2 id="monthly-comparison" className="text-lg font-semibold">Income vs expenses</h2>
        <dl className="mt-8 space-y-7 text-sm">
          {bars.map(({ label, amount, color }) => (
            <div key={label} className="grid grid-cols-2 gap-y-2">
              <dt>{label}</dt>
              <dd className="text-right font-semibold tabular-nums">{money(amount)}</dd>
              <dd aria-hidden="true" className="col-span-2 h-6 overflow-hidden rounded-md bg-slate-100">
                <div className={`h-full rounded-md ${color}`} style={{ width: `${maximum ? amount / maximum * 100 : 0}%` }} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
