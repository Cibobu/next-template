import { FC } from "react"

const DashboardPage: FC = () => {
  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700 }}>Admin Control Center</h2>
      <p style={{ color: "#64748b", marginTop: 8 }}>
        Portal versi upstream — fokus monitoring operasional harian.
      </p>
      <div style={{ marginTop: 16, border: "1px solid #cbd5e1", borderRadius: 12, padding: 16 }}>
        <strong>Chart Placeholder</strong>
        <p style={{ marginTop: 8, fontSize: 14 }}>Grafik traffic & conversion akan ditampilkan di sini.</p>
      </div>
    </div>
  )
}

export default DashboardPage
