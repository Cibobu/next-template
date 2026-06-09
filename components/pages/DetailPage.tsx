import { useRouter } from "next/router"
import { FC } from "react"
import { context } from "../../store"

const DetailPage: FC = () => {
  const ctx = context()
  const router = useRouter()
  const itemId = ctx.state.currentSlug?.id as string | undefined

  return (
    <div className="max-w-xl space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Detail Item</h1>
        <p className="text-sm text-slate-500">Informasi lengkap item master data.</p>
      </div>

      <div className="space-y-3 rounded-xl border border-slate-200 p-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">ID</p>
          <p className="text-base font-medium text-slate-900">{itemId || "-"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Nama</p>
          <p className="text-base font-medium text-slate-900">Item {itemId || "-"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Status</p>
          <span className="inline-flex rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">
            ACTIVE
          </span>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Deskripsi</p>
          <p className="text-sm text-slate-700">
            Data contoh untuk item {itemId || "-"} dari modul master data.
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
          onClick={() => router.push("/dashboard/master-data/list")}
        >
          Kembali ke List
        </button>
        <button
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          onClick={() => router.push(`/dashboard/master-data/${itemId}/edit`)}
        >
          Edit Item
        </button>
      </div>
    </div>
  )
}

export default DetailPage
