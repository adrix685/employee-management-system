
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Employees() {
  const navigate = useNavigate();

  // Employee records
  const [employees, setEmployees] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  // Sorting state
  const [sortOption, setSortOption] = useState("name-asc");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const employeesPerPage = 5;

  // Initial form values
  const initialFormData = {
    employeeId: "",
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
    status: "Active",
  };

  const [formData, setFormData] = useState(initialFormData);

  // Validation errors
  const [formErrors, setFormErrors] = useState({});

  // STEP 1: Fetch all employees
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/employees");
      const data = response.data;

      const employeeList = Array.isArray(data)
        ? data
        : data.employees || data.data || [];

      setEmployees(employeeList);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to fetch employees."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch employees when page loads
  useEffect(() => {
    fetchEmployees();
  }, []);

  // STEP 2: Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    // Clear the changed field's error
    setFormErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));
  };

  // STEP 3: Validate employee form
  const validateForm = () => {
    const errors = {};

    // Employee ID validation
    if (!formData.employeeId.trim()) {
      errors.employeeId = "Employee ID is required.";
    } else {
      const duplicateId = employees.some(
        (employee) =>
          employee.employeeId?.toLowerCase() ===
            formData.employeeId.trim().toLowerCase() &&
          employee._id !== editingId
      );

      if (duplicateId) {
        errors.employeeId = "Employee ID already exists.";
      }
    }

    // Name validation
    if (!formData.name.trim()) {
      errors.name = "Full name is required.";
    } else if (formData.name.trim().length < 2) {
      errors.name = "Name must contain at least 2 characters.";
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!emailPattern.test(formData.email.trim())) {
      errors.email = "Enter a valid email address.";
    } else {
      const duplicateEmail = employees.some(
        (employee) =>
          employee.email?.toLowerCase() ===
            formData.email.trim().toLowerCase() &&
          employee._id !== editingId
      );

      if (duplicateEmail) {
        errors.email = "Email already exists.";
      }
    }

    // Phone validation
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(formData.phone.trim())) {
      errors.phone =
        "Phone number must contain exactly 10 digits.";
    }

    // Department validation
    if (!formData.department.trim()) {
      errors.department = "Department is required.";
    }

    // Designation validation
    if (!formData.designation.trim()) {
      errors.designation = "Designation is required.";
    }

    // Salary validation
    if (formData.salary === "") {
      errors.salary = "Salary is required.";
    } else if (
      !Number.isFinite(Number(formData.salary)) ||
      Number(formData.salary) < 0
    ) {
      errors.salary = "Enter a valid non-negative salary.";
    }

    // Joining date validation
    if (!formData.joiningDate) {
      errors.joiningDate = "Joining date is required.";
    } else {
      const joiningDate = new Date(formData.joiningDate);

      if (Number.isNaN(joiningDate.getTime())) {
        errors.joiningDate = "Enter a valid joining date.";
      }
    }

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // STEP 4: Open form for adding employee
  const handleAdd = () => {
    setEditingId(null);
    setFormData({ ...initialFormData });
    setFormErrors({});
    setShowForm(true);
  };

  // STEP 5: Open form for editing employee
  const handleEdit = (employee) => {
    let formattedDate = "";

    if (employee.joiningDate) {
      const date = new Date(employee.joiningDate);

      if (!Number.isNaN(date.getTime())) {
        formattedDate = date.toISOString().slice(0, 10);
      }
    }

    setFormData({
      employeeId: employee.employeeId || "",
      name: employee.name || "",
      email: employee.email || "",
      phone: employee.phone || "",
      department: employee.department || "",
      designation: employee.designation || "",
      salary: employee.salary ?? "",
      joiningDate: formattedDate,
      status: employee.status || "Active",
    });

    setEditingId(employee._id);
    setFormErrors({});
    setShowForm(true);
  };

  // STEP 6: Close and reset form
  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ ...initialFormData });
    setFormErrors({});
  };

  // STEP 7: Add or update employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate before sending API request
    if (!validateForm()) {
      return;
    }

    const employeeData = {
      ...formData,
      employeeId: formData.employeeId.trim(),
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      department: formData.department.trim(),
      designation: formData.designation.trim(),
      salary: Number(formData.salary),
    };

    try {
      if (editingId) {
        await API.put(
          `/employees/${editingId}`,
          employeeData
        );

        alert("Employee updated successfully!");
      } else {
        await API.post("/employees", employeeData);

        alert("Employee added successfully!");
      }

      handleCancel();
      setCurrentPage(1);
      await fetchEmployees();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to save employee."
      );
    }
  };

  // STEP 8: Delete employee
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await API.delete(`/employees/${id}`);

      alert("Employee deleted successfully!");

      await fetchEmployees();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to delete employee."
      );
    }
  };

  // STEP 9: Get unique departments
  const departments = [
    ...new Set(
      employees
        .map((employee) => employee.department?.trim())
        .filter(Boolean)
    ),
  ];

  // STEP 10: Filter employees
  const filteredEmployees = employees.filter((employee) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      employee.name?.toLowerCase().includes(search) ||
      String(employee.employeeId || "")
        .toLowerCase()
        .includes(search) ||
      employee.email?.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" ||
      employee.status === statusFilter;

    const matchesDepartment =
      departmentFilter === "All" ||
      employee.department === departmentFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesDepartment
    );
  });

  // STEP 11: Sort filtered employees
  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    switch (sortOption) {
      case "name-asc":
        return (a.name || "").localeCompare(b.name || "");

      case "name-desc":
        return (b.name || "").localeCompare(a.name || "");

      case "salary-asc":
        return Number(a.salary || 0) - Number(b.salary || 0);

      case "salary-desc":
        return Number(b.salary || 0) - Number(a.salary || 0);

      case "date-newest":
        return (
          new Date(b.joiningDate || 0).getTime() -
          new Date(a.joiningDate || 0).getTime()
        );

      case "date-oldest":
        return (
          new Date(a.joiningDate || 0).getTime() -
          new Date(b.joiningDate || 0).getTime()
        );

      case "id-asc":
        return String(a.employeeId || "").localeCompare(
          String(b.employeeId || ""),
          undefined,
          { numeric: true }
        );

      case "id-desc":
        return String(b.employeeId || "").localeCompare(
          String(a.employeeId || ""),
          undefined,
          { numeric: true }
        );

      default:
        return 0;
    }
  });

  // STEP 12: Calculate pagination
  const totalPages = Math.ceil(
    sortedEmployees.length / employeesPerPage
  );

  const indexOfLastEmployee =
    currentPage * employeesPerPage;

  const indexOfFirstEmployee =
    indexOfLastEmployee - employeesPerPage;

  const currentEmployees = sortedEmployees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee
  );

  const startEmployee =
    sortedEmployees.length === 0
      ? 0
      : indexOfFirstEmployee + 1;

  const endEmployee = Math.min(
    indexOfLastEmployee,
    sortedEmployees.length
  );

  // Keep current page within valid range
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    } else if (totalPages === 0 && currentPage !== 1) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  // STEP 13: Display Employees page
  return (
    <div className="employees-container">

      <h1>Employee Management</h1>
      <p>Manage your organization's employees.</p>

      {/* Employee heading and buttons */}
      <div className="employees-header">
        <h2>All Employees</h2>

        <div>
          <button type="button" onClick={fetchEmployees}>
            Refresh
          </button>

          <button type="button" onClick={handleAdd}>
            Add Employee
          </button>
        </div>
      </div>

      {/* Add/Edit Employee Form */}
      {showForm && (
        <form onSubmit={handleSubmit} noValidate>

          <h2>
            {editingId ? "Edit Employee" : "Add New Employee"}
          </h2>

          {/* Employee ID */}
          <input
            type="text"
            name="employeeId"
            placeholder="Employee ID"
            value={formData.employeeId}
            onChange={handleChange}
          />
          {formErrors.employeeId && (
            <p className="field-error">{formErrors.employeeId}</p>
          )}

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
          {formErrors.name && (
            <p className="field-error">{formErrors.name}</p>
          )}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          {formErrors.email && (
            <p className="field-error">{formErrors.email}</p>
          )}

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            placeholder="10-digit Phone Number"
            value={formData.phone}
            onChange={handleChange}
            maxLength={10}
          />
          {formErrors.phone && (
            <p className="field-error">{formErrors.phone}</p>
          )}

          {/* Department */}
          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
          />
          {formErrors.department && (
            <p className="field-error">{formErrors.department}</p>
          )}

          {/* Designation */}
          <input
            type="text"
            name="designation"
            placeholder="Designation"
            value={formData.designation}
            onChange={handleChange}
          />
          {formErrors.designation && (
            <p className="field-error">{formErrors.designation}</p>
          )}

          {/* Salary */}
          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
            min="0"
          />
          {formErrors.salary && (
            <p className="field-error">{formErrors.salary}</p>
          )}

          {/* Joining Date */}
          <label htmlFor="joiningDate">
            Joining Date
          </label>

          <input
            type="date"
            id="joiningDate"
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
          />
          {formErrors.joiningDate && (
            <p className="field-error">{formErrors.joiningDate}</p>
          )}

          {/* Status */}
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button type="submit">
            {editingId ? "Update Employee" : "Save Employee"}
          </button>

          <button type="button" onClick={handleCancel}>
            Cancel
          </button>

        </form>
      )}

      {/* Loading message */}
      {loading && <p>Loading employees...</p>}

      {/* Error message */}
      {error && (
        <p className="error-message">{error}</p>
      )}

      {/* Empty employee list */}
      {!loading && !error && employees.length === 0 && (
        <p>No employees found. Add your first employee soon!</p>
      )}

      {/* Employee list and filters */}
      {!loading && !error && employees.length > 0 && (
        <>

          {/* Search, Filters and Sorting */}
          <div className="employee-filters">

            <input
              type="text"
              placeholder="Search by name, ID or email..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />

            {/* Department Filter */}
            <select
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Departments</option>

              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            {/* Sorting */}
            <select
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="name-asc">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
              <option value="salary-asc">Salary (Low to High)</option>
              <option value="salary-desc">Salary (High to Low)</option>
              <option value="date-newest">Joining Date (Newest)</option>
              <option value="date-oldest">Joining Date (Oldest)</option>
              <option value="id-asc">Employee ID (Ascending)</option>
              <option value="id-desc">Employee ID (Descending)</option>
            </select>

          </div>

          {/* Result count */}
          <p className="employee-result-count">
            Showing {startEmployee}–{endEmployee} of{" "}
            {sortedEmployees.length} employees
          </p>

          {/* No search results */}
          {sortedEmployees.length === 0 ? (
            <p>No employees match your search or filters.</p>
          ) : (
            <>
              {/* Employee Table */}
              <div className="employee-table-container">
                <table className="employee-table">

                  <thead>
                    <tr>
                      <th>Employee ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Designation</th>
                      <th>Phone</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentEmployees.map((employee) => (
                      <tr key={employee._id}>
                        <td>{employee.employeeId}</td>
                        <td>{employee.name}</td>
                        <td>{employee.email}</td>
                        <td>{employee.department}</td>
                        <td>{employee.designation}</td>
                        <td>{employee.phone}</td>
                        <td>{employee.status}</td>

                        <td>
                          <button
                            type="button"
                            className="view-button"
                            onClick={() =>
                              navigate(`/employees/${employee._id}`)
                            }
                          >
                            View Details
                          </button>

                          <button
                            type="button"
                            onClick={() => handleEdit(employee)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(employee._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((previousPage) =>
                        Math.max(previousPage - 1, 1)
                      )
                    }
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <button
                      type="button"
                      key={page}
                      className={
                        currentPage === page
                          ? "page-button active-page"
                          : "page-button"
                      }
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((previousPage) =>
                        Math.min(previousPage + 1, totalPages)
                      )
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>

                </div>
              )}

            </>
          )}

        </>
      )}

    </div>
  );
}

export default Employees;







/**
 * 
 * 
 * Understand the Edit functionality
The important new logic is:

1. handleEdit(employee)

Gets the selected employee's existing details and fills the form.

2. editingId

Identifies which employee is being edited.

3. API.put()

Sends updated employee information to your backend.
await API.put(`/employees/${editingId}`, employeeData);


4. handleSubmit()

Now decides whether to add or update:
Condition	API request
editingId is null	POST /employees
editingId has an ID	PUT /employees/:id

Step 2: Test Edit Employee
1. Save Employees.jsx.
2. Open your Employees page.
3. Find your existing employee (jay).
4. Click Edit.
5. Change the designation from aiml to AI/ML Developer.
6. Click Update Employee.
 */