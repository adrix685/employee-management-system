
const express = require("express");
const router = express.Router();

const {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

// POST - Create employee
router.post("/", createEmployee);

// GET - Get all employees
router.get("/", getAllEmployees);

// GET - Get employee by ID
router.get("/:id", getEmployeeById);

// PUT - Update employee
router.put("/:id", updateEmployee);

// DELETE - Delete employee
router.delete("/:id", deleteEmployee);

module.exports = router;
