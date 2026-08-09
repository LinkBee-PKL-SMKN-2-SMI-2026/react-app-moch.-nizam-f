interface EmployeeProps {
  name: string
  role: string
  isActive: boolean
  department: string
}

const departmentColors: Record<string, string> = {
  IT: "border-blue-500",
  HR: "border-pink-500",
  Finance: "border-green-500",
  Marketing: "border-purple-500",
  Operations: "border-orange-500",
}

export default function EmployeeCard({
  name,
  role,
  isActive,
  department,
}: EmployeeProps) {
  const borderColor =
    departmentColors[department] ?? "border-gray-400"

  return (
    <div
      className={`border-2 ${borderColor} rounded-lg p-5 bg-white shadow-md`}
    >
      <h2 className="text-xl font-bold text-gray-800">
        {name}
      </h2>

      <p className="text-gray-600">{role}</p>

      <p className="mt-2">
        Status:{" "}
        <span
          className={
            isActive
              ? "text-green-600 font-semibold"
              : "text-red-600 font-semibold"
          }
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Department: {department}
      </p>
    </div>
  )
}