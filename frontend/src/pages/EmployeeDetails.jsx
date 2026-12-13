
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, UserCircle } from "lucide-react";

import API from "../services/api";

function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch one employee using the ID from the URL
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await API.get(`/employees/${id}`);
        setEmployee(response.data.employee || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load employee details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  if (loading) {
    return <p>Loading employee details...</p>;
  }

  if (error || !employee) {
    return (
      <div className="employee-details-container">
        <p className="error-message">
          {error || "Employee not found."}
        </p>

        <button onClick={() => navigate("/employees")}>
          Back to Employees
        </button>
      </div>
    );
  }

  return (
    <div className="employee-details-container">

      {/* Header */}
      <div className="details-header">
        <button
          className="back-button"
          onClick={() => navigate("/employees")}
        >
          <ArrowLeft size={18} />
          Back to Employees
        </button>

        <h1>Employee Details</h1>
        <p>Complete employee information</p>
      </div>

      {/* Profile Card */}
      <div className="employee-profile-card">

        <div className="profile-heading">
          <div className="profile-avatar">
            <UserCircle size={55} />
          </div>

          <div>
            <h2>{employee.name}</h2>
            <p>{employee.designation}</p>
          </div>

          <span
            className={`employee-status ${
              employee.status === "Active"
                ? "status-active"
                : "status-inactive"
            }`}
          >
            {employee.status}
          </span>
        </div>

        {/* Personal Information */}
        <div className="details-section">
          <h3>Personal Information</h3>

          <div className="details-grid">
            <div>
              <span>Employee ID</span>
              <strong>{employee.employeeId || "N/A"}</strong>
            </div>

            <div>
              <span>Full Name</span>
              <strong>{employee.name || "N/A"}</strong>
            </div>

            <div>
              <span>Email Address</span>
              <strong>{employee.email || "N/A"}</strong>
            </div>

            <div>
              <span>Phone Number</span>
              <strong>{employee.phone || "N/A"}</strong>
            </div>
          </div>
        </div>

        {/* Job Information */}
        <div className="details-section">
          <h3>Job Information</h3>

          <div className="details-grid">
            <div>
              <span>Department</span>
              <strong>{employee.department || "N/A"}</strong>
            </div>

            <div>
              <span>Designation</span>
              <strong>{employee.designation || "N/A"}</strong>
            </div>

            <div>
              <span>Salary</span>
              <strong>
                {employee.salary != null
                  ? `₹${Number(employee.salary).toLocaleString("en-IN")}`
                  : "N/A"}
              </strong>
            </div>

            <div>
              <span>Joining Date</span>
              <strong>
                {employee.joiningDate
                  ? new Date(employee.joiningDate).toLocaleDateString("en-IN")
                  : "N/A"}
              </strong>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default EmployeeDetails;
