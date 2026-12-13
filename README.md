
# Employee Management System

A full-stack web application that allows administrators to manage employee records through a secure and user-friendly dashboard.

The system supports CRUD operations (Create, Read, Update, Delete), employee data validation, and admin authentication.

## Project Overview

The Employee Management System is designed to simplify employee record management. Administrators can log in securely, view employee statistics, manage employee information, and control access to protected pages.



## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt

### Development Tools
- Visual Studio Code
- Postman / Thunder Client
- Git and GitHub



## Key Features

### Admin Authentication
- Secure administrator login.
- JWT-based authentication.
- Protected routes to prevent unauthorized access.
- Logout functionality.

### Dashboard
- Total employee count.
- Active and inactive employee statistics.
- Department overview.
- Recently added employees.

### Employee Management
- Add new employee records.
- View all employees.
- Update employee information.
- Delete employee records.
- Search and filter employees.
- Sort and paginate employee records.
- View individual employee details.

### Validation and Security
- Form validation.
- Protected backend API routes.
- Password hashing using bcrypt.
- Authentication middleware.



## Project Structure

Employee Management System/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md



## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd "Employee Management System"
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### 4. Open the Application

Visit:

http://localhost:5173



## API Overview

The backend provides REST API endpoints for authentication and employee management.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/admin/login | Admin login |
| GET | /api/employees | Get all employees |
| POST | /api/employees | Add an employee |
| PUT | /api/employees/:id | Update an employee |
| DELETE | /api/employees/:id | Delete an employee |

Employee endpoints require a valid authentication token.

## Future Improvements

- Role-based access control.
- Export employee records to PDF or Excel.
- Employee profile pictures.
- Improved reporting and analytics.

## Author

**Adri Das**

BCA (Hons.) Student

GitHub: https://github.com/adrix685

## License

This project was developed for educational and learning purposes.
