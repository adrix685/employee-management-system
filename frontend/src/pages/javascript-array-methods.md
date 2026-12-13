# JavaScript Array Methods — Employee Management System

## 1. `.length` — Count Items

- Counts the total number of elements in an array.
- Does not check any condition.

```javascript
// Count the total number of employees
const totalEmployees = employees.length;
```

Example: If there are 4 employees, the result is `4`.

## 2. `.filter()` — Select Specific Items

- Checks every element in an array.
- Returns only the elements that match a condition.
- Does not modify the original array.

```javascript
// Select employees whose status is Active
const activeEmployees = employees.filter(
  (employee) => employee.status === "Active"
);

// Count the active employees
const totalActive = activeEmployees.length;
```

Example: If 3 employees are Active, the result is `3`.

## 3. `.map()` — Extract or Transform Data

- Goes through every element in an array.
- Creates a new array using the returned value.
- Does not remove duplicate values.

```javascript
// Extract department names from all employees
const departments = employees.map(
  (employee) => employee.department
);
```

Example:

Input:
```javascript
["IT", "HR", "IT", "HR"]
```

Output:
```javascript
["IT", "HR", "IT", "HR"]
```

## 4. `new Set()` — Remove Duplicate Values

- Stores only unique values.
- Automatically removes duplicates.
- `.size` counts the unique values.

```javascript
// Remove duplicate department names
const uniqueDepartments = new Set(
  ["IT", "HR", "IT", "HR"]
);

// Count unique departments
const totalDepartments = uniqueDepartments.size;
```

Output: `2`

Unique departments: IT and HR.

---

## Quick Revision

| Method | Purpose |
|---|---|
| `.length` | Count array elements |
| `.filter()` | Select matching elements |
| `.map()` | Extract or transform elements |
| `new Set()` | Remove duplicate values |
| `.size` | Count unique Set values |

## Real Project Example — Dashboard Statistics

```javascript
// Count all employees
const totalEmployees = employees.length;

// Select and count active employees
const activeEmployees = employees.filter(
  (employee) => employee.status === "Active"
).length;

// Select and count inactive employees
const inactiveEmployees = employees.filter(
  (employee) => employee.status === "Inactive"
).length;

// Extract department names, remove duplicates and count them
const totalDepartments = new Set(
  employees.map((employee) => employee.department)
).size;
```

**Remember:**
- `length` = How many?
- `filter()` = Which ones?
- `map()` = What information?
- `Set()` = Which unique values?


Why is it used in useEffect?
React expects a function inside useEffect.


What does async mean?

Sometimes JavaScript needs to wait for something, such as:
- Getting data from a backend.
- Reading a file.
- Waiting for an API response.


const response = await API.get("/employees");
Think of await as wait for the result.
When JavaScript sends a request to your backend, the response takes some time.