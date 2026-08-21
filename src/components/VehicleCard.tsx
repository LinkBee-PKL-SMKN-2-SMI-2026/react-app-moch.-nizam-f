import type { Vehicle } from "../types/vehicle"

interface VehicleCardProps {
  vehicle: Vehicle
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-md">
      <h2 className="text-xl font-bold text-slate-800">
        {vehicle.name}
      </h2>

      <p className="mt-1 text-slate-600">
        {vehicle.brand}
      </p>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p>
          <span className="font-semibold">Plat:</span>{" "}
          {vehicle.plateNumber}
        </p>

        <p>
          <span className="font-semibold">Transmisi:</span>{" "}
          {vehicle.transmission}
        </p>

        <p>
          <span className="font-semibold">Kategori:</span>{" "}
          {vehicle.category.name}
        </p>
      </div>

      <p
        className={`mt-4 font-semibold ${
          vehicle.isActive
            ? "text-green-600"
            : "text-red-600"
        }`}
      >
        {vehicle.isActive ? "Tersedia" : "Tidak tersedia"}
      </p>
    </div>
  )
}