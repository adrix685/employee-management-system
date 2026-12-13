
import { useEffect, useState } from "react";

import {
  Users,
  UserCheck,
  UserX,
  Building2,
} from "lucide-react";

import API from "../services/api";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // STEP 1: Fetch employees from backend
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await API.get("/employees");

        const data = response.data;

        const employeeList = Array.isArray(data)
          ? data
          : data.employees || data.data || [];

        setEmployees(employeeList);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load dashboard statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);



  // STEP 2: Calculate statistics

  // Count the total number of employees in the employees array
  const totalEmployees = employees.length;


  // Count employees whose status is "Active"
  const activeEmployees = employees.filter(
    // Check whether the current employee's status is Active
    (employee) => employee.status === "Active"
    //employee.status
    //This accesses the status of an individual employee.
    // Count how many employees passed the filter
  ).length;

  //This tells us how many employees are in the array.
 //For our example, the result is 3.


  // Count employees whose status is "Inactive"
  const inactiveEmployees = employees.filter(
    // Check whether the current employee's status is Inactive
    (employee) => employee.status === "Inactive"
    // Count how many employees passed the filter
  ).length;


  // Find the total number of unique departments
  const totalDepartments = new Set(

    // Extract the department name from every employee
    employees
      .map((employee) =>

        // Remove extra spaces from the beginning and end of the department name
        employee.department?.trim()

      )

      // Remove empty, null or undefined department values
      .filter(Boolean)

    // Set removes duplicate department names
  ).size; // Count the remaining unique departments

  // STEP 3: Statistics data
  const statistics = [
    {
      title: "Total Employees",
      value: totalEmployees,
      icon: Users,
      color: "blue",
    },
    {
      title: "Active Employees",
      value: activeEmployees,
      icon: UserCheck,
      color: "green",
    },
    {
      title: "Inactive Employees",
      value: inactiveEmployees,
      icon: UserX,
      color: "red",
    },
    {
      title: "Departments",
      value: totalDepartments,
      icon: Building2,
      color: "purple",
    },
  ];

  // STEP 4: Calculate department overview
  const departmentOverview = Object.entries(
    employees.reduce((result, employee) => {
      const department = employee.department?.trim();

      if (department) {
        result[department] = (result[department] || 0) + 1;
      }

      return result;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  // STEP 5: Get five most recent employees
  const recentEmployees = [...employees]
    .sort((a, b) => {
      const dateA = new Date(a.createdAt || a.joiningDate).getTime();
      const dateB = new Date(b.createdAt || b.joiningDate).getTime();

      return (
        (Number.isFinite(dateB) ? dateB : 0) -
        (Number.isFinite(dateA) ? dateA : 0)
      );
    })
    .slice(0, 5);

  return (
    <div className="dashboard-container">

      {/* Dashboard Heading */}
      <h1>Dashboard Overview</h1>

      <p>
        Welcome to your Employee Management System.
        Here is your organization's summary.
      </p>

      {/* Loading State */}
      {loading && <p>Loading dashboard...</p>}

      {/* Error State */}
      {error && (
        <p className="error-message">{error}</p>
      )}

      {!loading && !error && (
        <>

          {/* STEP 6: Statistics Cards */}
          <div className="dashboard-cards">
            {statistics.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="dashboard-card"
                  key={item.title}
                >
                  <div className={`stat-icon ${item.color}`}>
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>

                  <h2>{item.value}</h2>
                </div>
              );
            })}
          </div>

          {/* STEP 7: Dashboard Sections */}
          <div className="dashboard-sections">

            {/* Recent Employees */}
            <div className="dashboard-panel">

              <div className="panel-header">
                <h2>Recent Employees</h2>
                <span>Latest 5 records</span>
              </div>

              {recentEmployees.length === 0 ? (
                <p className="empty-message">
                  No employees available.
                </p>
              ) : (
                <div className="recent-employee-list">

                  {recentEmployees.map((employee) => (
                    <div
                      className="recent-employee"
                      key={employee._id}
                    >

                      <div className="employee-avatar">
                        {employee.name?.charAt(0).toUpperCase() || "?"}
                      </div>

                      <div className="recent-employee-info">
                        <h4>{employee.name}</h4>
                        <p>{employee.designation}</p>
                      </div>

                      <span
                        className={`employee-status ${employee.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                          }`}
                      >
                        {employee.status}
                      </span>

                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* Department Overview */}
            <div className="dashboard-panel">

              <div className="panel-header">
                <h2>Department Overview</h2>
                <span>{totalDepartments} departments</span>
              </div>

              {departmentOverview.length === 0 ? (
                <p className="empty-message">
                  No department information available.
                </p>
              ) : (
                <div className="department-list">

                  {departmentOverview.map(([department, count]) => {
                    const percentage =
                      totalEmployees > 0
                        ? (count / totalEmployees) * 100
                        : 0;

                    return (
                      <div
                        className="department-item"
                        key={department}
                      >

                        <div className="department-info">
                          <strong>{department}</strong>
                          <span>
                            {count} {count === 1 ? "Employee" : "Employees"}
                          </span>
                        </div>

                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>

                      </div>
                    );
                  })}

                </div>
              )}

            </div>

          </div>

        </>
      )}

    </div>
  );
}

export default Dashboard;


/*


Understand this code
- useAuth() accesses the logged-in admin's information.
- admin?.name displays the admin's name if available.
- Dashboard cards currently show 0 as placeholder values. Later, we'll connect them to MongoDB through your backend API.
 */