import { Link, Outlet, useNavigate } from "react-router-dom"
import { useAuthStore } from "../stores/useAuthStore"

export default function MainLayout() {
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="w-64 bg-slate-900 p-6 text-white flex flex-col justify-between">
        <div className="flex flex-col gap-6">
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
        </div>

        <button
          onClick={handleLogout}
          className="w-full rounded-lg bg-red-600 py-2 font-medium text-white transition-colors hover:bg-red-700"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}