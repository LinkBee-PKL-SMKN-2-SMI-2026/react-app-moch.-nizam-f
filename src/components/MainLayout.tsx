import { Link, Outlet } from "react-router-dom"

export default function MainLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar Dark */}
      <aside className="w-64 bg-slate-900 p-6 text-white flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-blue-400">Rent Car Admin</h1>

        <nav className="flex flex-col gap-2">
          <Link
            to="/vehicles"
            className="rounded-lg px-4 py-2.5 font-medium hover:bg-slate-800 transition-colors"
          >
            Katalog Kendaraan
          </Link>
          <Link
            to="/vehicles/new"
            className="rounded-lg px-4 py-2.5 font-medium hover:bg-slate-800 transition-colors"
          >
            Tambah Kendaraan
          </Link>
        </nav>
      </aside>

      {/* Area Konten Utama */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}