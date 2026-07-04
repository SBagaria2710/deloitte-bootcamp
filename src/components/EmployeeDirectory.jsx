import { useState } from "react";

function EmployeeDirectory({ employees = [] }) {
  const [searchText, setSearchText] = useState("");

  const query = searchText.trim().toLowerCase();

  const filteredEmployees = employees.filter((employee) => {
    return (
      employee.name.toLowerCase().includes(query) ||
      employee.role.toLowerCase().includes(query) ||
      employee.location.toLowerCase().includes(query)
    );
  });

  // useEffect(() => {
  //   async function fetchEmployees() {
  //     try {
  //       setLoading(true);
  //       const response = await fetch("/api/employees");
  //       const data = await response.json();
  //       setEmployees(data);
  //     } catch (error) {
  //       setError("Failed to load employees");
  //     } finally {
  //       setLoading(false);
  //     }
  //   }

  //   fetchEmployees();
  // }, []);

  return (
    <div>
      <input
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Search employees"
      />

      {filteredEmployees.length === 0 ? (
        <p>No employees found</p>
      ) : (
        <>
          <p>{filteredEmployees.length} employees found</p>

          {filteredEmployees.map((employee) => (
            <div key={employee.id}>
              <h3>{employee.name}</h3>
              <p>{employee.role}</p>
              <p>{employee.location}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default EmployeeDirectory;