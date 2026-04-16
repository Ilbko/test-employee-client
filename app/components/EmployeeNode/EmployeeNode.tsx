import { useEffect, useState } from "react";
import type { Employee } from "~/types/Employee";
import { toggleEmployee } from "~/api/employees/employees-api";

export const EmployeeNode = ({ employee }: { employee: Employee }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEnabled, setIsEnabled] = useState(employee.Enabled);
  const [isToggling, setIsToggling] = useState(false);

  useEffect(() => {
    setIsEnabled(employee.Enabled);
  }, [employee.Enabled]);

  const handleToggle = async () => {
    setIsToggling(true);
    const newStatus = !isEnabled;
    try {
      await toggleEmployee(employee.Id, newStatus);
      setIsEnabled(newStatus);
      employee.Enabled = newStatus;
    } catch (error) {
      console.log(error);
    } finally {
      setIsToggling(false);
    }
  };

  const hasSubordinates =
    employee.Subordinates && employee.Subordinates.length > 0;

  return (
    <div className="ml-4 mt-3">
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          {hasSubordinates ? (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-5 h-5 flex items-center justify-center bg-black text-white text-xs cursor-pointer font-bold"
            >
              {isExpanded ? "-" : "+"}
            </button>
          ) : (
            <span className="w-5 h-5" />
          )}
          <div className="flex flex-col">
            <span className="font-medium text-black">{employee.Name}</span>
            <span className="text-xs text-black">
              ID: {employee.Id} &bull; {isEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>
        </div>
        <div>
          <button
            onClick={handleToggle}
            disabled={isToggling}
            className={`w-5 h-5 flex items-center justify-center text-white text-xs cursor-pointer font-bold disabled:opacity-50 ${
              isEnabled ? "bg-red-500" : "bg-green-500"
            }`}
          >
            {isEnabled ? "-" : "+"}
          </button>
        </div>
      </div>
      {isExpanded && hasSubordinates && (
        <div className="">
          {employee.Subordinates!.map((sub) => (
            <EmployeeNode key={sub.Id} employee={sub} />
          ))}
        </div>
      )}
    </div>
  );
};
