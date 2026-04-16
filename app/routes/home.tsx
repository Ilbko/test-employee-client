import { useState } from "react";
import type { Route } from "./+types/home";
import { getEmployeeById } from "~/api/employees/employees-api";
import { EmployeeNode } from "~/components/EmployeeNode/EmployeeNode";
import type { Employee } from "~/types/Employee";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Employee Directory" },
    { name: "description", content: "Search and view employees" },
  ];
}

export default function Home() {
  const [searchId, setSearchId] = useState("");
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchId) return;
    setEmployee(null);
    setIsLoading(true);
    try {
      const data = await getEmployeeById(Number(searchId));
      setEmployee(data);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto font-sans">
      <div className="flex gap-3 mb-6">
        <input
          type="number"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          className="flex-1 border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          className="bg-black text-white rounded-md px-6 py-2 font-medium"
        >
          {"Search"}
        </button>
      </div>

      {isLoading && <p>Loading...</p>}

      {employee && (
        <div className="border border-gray-200 rounded-lg p-2 bg-white shadow-sm">
          <EmployeeNode employee={employee} />
        </div>
      )}
    </div>
  );
}
