import { FC } from "react"

const stats = [
  { label: "Total Items", value: "128", trend: "+12%" },
  { label: "Active Users", value: "42", trend: "+5%" },
  { label: "Pending Tasks", value: "7", trend: "-2%" },
]

const DashboardPage: FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-slate-500">
          Ringkasan aktivitas dan statistik utama aplikasi.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{item.value}</p>
            <p className="mt-1 text-xs font-medium text-emerald-600">{item.trend} minggu ini</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <h2 className="text-sm font-semibold text-slate-700">Quick Tips</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li>Gunakan menu Master Data untuk mengelola item.</li>
          <li>Filter dan pencarian tersedia di halaman list.</li>
          <li>Perubahan form create/edit tersimpan via API mock.</li>
        </ul>
      </div>
    </div>
  )
}

export default DashboardPage
