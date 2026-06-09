import { useRouter } from "next/router"
import { FC, useMemo, useState } from "react"

type ItemStatus = "ACTIVE" | "INACTIVE"

interface MasterItem {
  id: string
  name: string
  status: ItemStatus
}

const mockItems: MasterItem[] = [
  { id: "1", name: "Detail 1", status: "ACTIVE" },
  { id: "2", name: "Detail 2", status: "INACTIVE" },
  { id: "3", name: "Premium Package", status: "ACTIVE" },
  { id: "4", name: "Legacy Record", status: "INACTIVE" },
]

const statusClass: Record<ItemStatus, string> = {
  ACTIVE: "bg-emerald-100 text-emerald-700",
  INACTIVE: "bg-slate-100 text-slate-600",
}

const ListPage: FC = () => {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"" | ItemStatus>("")

  const filteredItems = useMemo(() => {
    return mockItems.filter((item) => {
      const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = statusFilter ? item.status === statusFilter : true
      return matchesQuery && matchesStatus
    })
  }, [query, statusFilter])

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Master Data List</h1>
          <p className="text-sm text-slate-500">{filteredItems.length} item ditampilkan</p>
        </div>
        <button
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          onClick={() => router.push("/dashboard/master-data/create")}
        >
          Create Item
        </button>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={query}
          placeholder="Cari nama item..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          value={statusFilter}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
          onChange={(e) => setStatusFilter(e.target.value as "" | ItemStatus)}
        >
          <option value="">Semua status</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => (
              <tr key={item.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{item.name}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusClass[item.status]}`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      className="rounded-md border border-slate-300 px-2 py-1 hover:bg-slate-50"
                      onClick={() => router.push(`/dashboard/master-data/${item.id}/detail`)}
                    >
                      Detail
                    </button>
                    <button
                      className="rounded-md border border-indigo-300 px-2 py-1 text-indigo-700 hover:bg-indigo-50"
                      onClick={() => router.push(`/dashboard/master-data/${item.id}/edit`)}
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredItems.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-slate-500">
                  Tidak ada item yang cocok dengan filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListPage
