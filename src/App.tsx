import { useState } from "react"
import EmployeeCard from "./components/EmployeeCard"
import EmployeeForm from "./components/EmployeeForm"
import type { Employee } from "./types/employee"

const initialEmployees: Employee[] = [
  {
    id: 1,
    name: "Budi Santoso",
    role: "Frontend Developer",
    isActive: true,
    department: "IT",
  },
  {
    id: 2,
    name: "Siti Aminah",
    role: "HR Specialist",
    isActive: true,
    department: "HR",
  },
  {
    id: 3,
    name: "Agus Pratama",
    role: "Financial Analyst",
    isActive: false,
    department: "Finance",
  },
  {
    id: 4,
    name: "Dina Permata",
    role: "Marketing Specialist",
    isActive: true,
    department: "Marketing",
  },
  {
    id: 5,
    name: "Rizky Maulana",
    role: "Warehouse Staff",
    isActive: true,
    department: "Operations",
  },
]

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees)

  const handleAddEmployee = (newEmployee: Employee) => {
    setEmployees((prevEmployees) => [
      ...prevEmployees,
      newEmployee,
    ])
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="mb-8 text-4xl font-bold text-slate-800">
        Employee List
      </h1>

      <EmployeeForm onAddEmployee={handleAddEmployee} />

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
            role={employee.role}
            isActive={employee.isActive}
            department={employee.department}
          />
        ))}
      </div>
    </main>
  )
}