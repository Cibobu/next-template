import { useRouter } from "next/router"
import { FC, FormEvent, useEffect, useState } from "react"
import { context } from "../../store"

const CreatePage: FC = () => {
  const ctx = context()
  const router = useRouter()
  const isEditMode = router.asPath.includes("edit")
  const itemId = ctx.state.currentSlug?.id as string | undefined

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")

  useEffect(() => {
    if (isEditMode && itemId) {
      setName(`Item ${itemId}`)
      setDescription(`Deskripsi untuk item ${itemId}`)
    }
  }, [isEditMode, itemId])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    ctx.dispatch({
      isModal: {
        title: isEditMode ? "Perubahan Disimpan" : "Item Dibuat",
        desc: `${name} berhasil ${isEditMode ? "diperbarui" : "ditambahkan"}.`,
        onOk: () => router.push("/dashboard/master-data/list"),
      },
    })
  }

  return (
    <div className="max-w-xl space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          {isEditMode ? "Edit Item" : "Create Item"}
        </h1>
        <p className="text-sm text-slate-500">
          {isEditMode ? `Mengedit item ID: ${itemId || "-"}` : "Tambahkan item master data baru."}
        </p>
      </div>

      <form className="space-y-4 rounded-xl border border-slate-200 p-4" onSubmit={handleSubmit}>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-slate-700">Nama</span>
          <input
            required
            type="text"
            value={name}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="block space-y-1 text-sm">
          <span className="font-medium text-slate-700">Deskripsi</span>
          <textarea
            required
            rows={4}
            value={description}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className="flex gap-2">
          <button
            type="button"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
            onClick={() => router.back()}
          >
            Batal
          </button>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            {isEditMode ? "Simpan Perubahan" : "Simpan Item"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreatePage
