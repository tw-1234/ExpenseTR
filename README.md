# 💰 SmartSpend – Expense Tracker

SmartSpend is a full-stack expense tracking web application that helps users record, manage, and monitor their daily spending.

The application provides user authentication, expense management, spending summaries, an interactive dashboard, and spending history. Expense data is stored in MongoDB and can be retrieved for the logged-in user.

---

## 📌 Project Overview

SmartSpend was developed as a full-stack web application using **React.js** for the frontend, **Node.js and Express.js** for the backend, and **MongoDB** for database storage.

The main goal of the project is to provide a simple and user-friendly platform where users can:

* Create an account
* Login to their account
* Add expenses
* Categorize expenses
* Add notes to expenses
* View daily spending
* View monthly spending
* View average spending
* Identify their dominant spending category
* View expenses using charts
* Filter spending history
* Store and retrieve expense data from MongoDB

---

## ✨ Features

### 🔐 User Authentication

* User registration
* User login
* Password hashing using bcrypt
* Username uniqueness validation
* Login state maintained using localStorage
* Logout functionality

### 💸 Expense Management

Users can add expenses by providing:

* Category
* Amount
* Note
* Date

Available expense categories include:

* Food
* Shopping
* Travel
* Bills
* Others

### 📊 Spending Dashboard

The dashboard provides visual information about expenses.

Users can view:

* Daily expenses
* Weekly expenses
* Monthly expenses

Expense data is displayed using bar charts.

### 📈 Spending Metrics

The Home page calculates and displays:

* Total amount spent today
* Average spending
* Total spending for the current month
* Dominant spending category

### 📋 Spending History

The History section displays stored expenses in a table.

Users can filter expenses by:

* All
* Daily
* Weekly
* Monthly

The table displays:

* Date
* Category
* Amount
* Note

---

# 🛠️ Technologies Used

## Frontend

* React.js
* React Router DOM
* JavaScript
* HTML
* CSS
* Bootstrap
* Recharts

## Backend

* Node.js
* Express.js
* REST APIs
* CORS
* dotenv

## Database

* MongoDB
* MongoDB Atlas
* Mongoose

## Authentication & Security

* bcryptjs
* localStorage

## Development Tools

* VS Code
* Git
* GitHub
* npm

---

# 🏗️ Project Architecture

SmartSpend follows a **client-server architecture**.

The React frontend is responsible for the user interface and user interactions. Users can register, login, add expenses, view spending information, and access their expense history.

The React frontend communicates with the Node.js and Express.js backend using REST API requests.

The Express.js backend receives requests from the frontend, processes the request, validates the provided information, and communicates with MongoDB through Mongoose.

MongoDB Atlas stores user and expense information in the database.

### Overall Application Flow

```text
User
  ↓
React Frontend
  ↓
REST API
  ↓
Express.js Backend
  ↓
Mongoose
  ↓
MongoDB Atlas
```

When data is requested, the flow works in the reverse direction:

```text
MongoDB Atlas
  ↓
Mongoose
  ↓
Express.js Backend
  ↓
REST API
  ↓
React Frontend
```

---

# 📂 Project Structure

```text
SmartSpend/
│
├── backend/
│   │
│   ├── api/
│   │   └── index.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Expense.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   └── expenses.js
│   │
│   ├── .env
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   │
│   ├── src/
│   │   │
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Dashboard.css
│   │   │   ├── History.jsx
│   │   │   ├── History.css
│   │   │   ├── Home.jsx
│   │   │   ├── Home.css
│   │   │   ├── Login.jsx
│   │   │   ├── Login.css
│   │   │   ├── Navbar.jsx
│   │   │   └── Logout.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── ExpensesContext.jsx
│   │   │
│   │   ├── App.js
│   │   └── index.js
│   │
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

---

# 🔄 How the Application Works

## 1. User Registration

A new user enters a username and password on the registration page.

The React frontend sends the information to the backend using a `POST` request.

The backend receives the request through the authentication route.

The server checks whether the username already exists in MongoDB.

If the username does not exist, a new user is created.

Before storing the password, **bcrypt** hashes the password for security.

The user information is then stored in MongoDB.

---

## 2. User Login

When the user enters their username and password, the frontend sends a `POST` request to:

```text
/auth/login
```

The Express backend searches MongoDB for the username.

The stored hashed password is compared with the password entered by the user using bcrypt.

If the credentials are correct, the backend sends a successful response.

The React frontend stores the username in `localStorage` and allows the user to access the application.

---

## 3. Adding an Expense

After logging in, the user can add a new expense.

The user provides:

* Category
* Amount
* Note
* Date

The React frontend sends the expense information to the backend using the expense API.

The Express backend processes the request and stores the expense in MongoDB through Mongoose.

Once the expense is saved, the frontend updates the expense data displayed throughout the application.

---

# 🔌 REST API

The frontend and backend communicate using REST APIs.

## Authentication APIs

### Register

```http
POST /auth/register
```

Used to create a new user.

### Request Example

```json
{
  "username": "john",
  "password": "123456"
}
```

---

### Login

```http
POST /auth/login
```

Used to authenticate an existing user.

### Request Example

```json
{
  "username": "john",
  "password": "123456"
}
```

---

## Expense APIs

### Add Expense

```http
POST /expenses
```

Used to add a new expense.

### Request Example

```json
{
  "userId": "john",
  "category": "Food",
  "amount": 250,
  "note": "Lunch",
  "date": "2026-08-31"
}
```

---

### Get User Expenses

```http
GET /expenses/:userId
```

Used to retrieve all expenses belonging to a particular user.

### Example

```http
GET /expenses/john
```

The backend searches MongoDB using the user's ID/username and returns the stored expenses.

---

# 🗄️ Database

SmartSpend uses **MongoDB Atlas** as the cloud database.

**Mongoose** is used to connect the Node.js application with MongoDB and to define the structure of the data.

The application contains two main models:

## User Model

The User model stores:

* `username`
* `password`

The password is hashed using bcrypt before being stored.

---

## Expense Model

The Expense model stores information such as:

* `userId`
* `category`
* `amount`
* `note`
* `date`

Each expense is associated with a particular user.

This allows the application to retrieve expenses belonging to the logged-in user.

---

# 🔐 Password Security

Passwords are not stored as plain text.

The application uses **bcryptjs** to hash passwords before saving them in MongoDB.

During login, bcrypt compares the entered password with the stored hashed password.

This provides a basic level of password protection.

> Note: For a production application, additional authentication and security mechanisms such as JWT, secure cookies, rate limiting, and stronger input validation should be considered.

---

# ⚛️ React Frontend

The frontend is developed using **React.js**.

The application is divided into different components.

## Login

Handles:

* User registration
* User login
* Form validation
* Authentication requests

---

## Home

Displays:

* Welcome message
* Today's spending
* Average spending
* Monthly spending
* Dominant category
* Add Expense form

---

## Dashboard

Displays:

* Daily spending
* Weekly spending
* Monthly spending
* Expense charts

**Recharts** is used to visualize the expense data.

---

## History

Displays:

* Expense date
* Category
* Amount
* Notes

It also provides filtering options.

---

## Navbar

Provides navigation between:

* Home
* Dashboard
* History
* Logout

---

# 🔄 React Context API

The project uses **React Context API** to manage application-wide data.

## AuthContext

`AuthContext` manages authentication-related information.

It handles:

* Current user
* Login
* Logout
* Authentication status
* localStorage

---

## ExpensesContext

`ExpensesContext` manages expense-related information.

It handles:

* Fetching expenses
* Adding expenses
* Maintaining the expense list
* Sharing expense data between components

This avoids having to pass the same data through multiple components using props.

---

# 📊 Expense Calculation

The Home page calculates spending information from the expense data retrieved from MongoDB.

## Today's Spending

The application filters expenses whose date matches today's date and calculates the total amount.

---

## Monthly Spending

The application checks the month and year of each expense and calculates the total spending for the current month.

---

## Average Spending

The application calculates the average amount spent across the stored expenses.

---

## Dominant Category

The application groups expenses by category and identifies the category with the highest total spending.

---

# 📈 Data Visualization

The Dashboard uses the **Recharts** library.

Expense data is grouped by date and converted into chart data.

The chart displays the amount spent on different dates.

Users can switch between:

* Daily
* Weekly
* Monthly

views.

---

# 🌐 Backend

The backend is built using **Node.js** and **Express.js**.

Node.js provides the runtime environment for executing JavaScript on the server.

Express.js is used to create the backend server and REST API routes.

The backend performs tasks such as:

* Receiving API requests
* Processing user registration
* Processing login requests
* Adding expenses
* Retrieving expenses
* Communicating with MongoDB
* Returning JSON responses

---

# 🔗 MongoDB Connection

The application connects to MongoDB Atlas using a MongoDB connection string stored in an environment variable.

Example:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ET
```

Environment variables are used so that sensitive database credentials are not directly written into the application code.

---

# ⚙️ Environment Variables

Create a `.env` file inside the `backend` folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Do **not** upload the `.env` file containing your actual MongoDB credentials to GitHub.

Add `.env` to `.gitignore`:

```text
.env
```

---

# 🚀 How to Run the Project Locally

## Step 1: Clone the Repository

Clone the GitHub repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project folder:

```bash
cd SmartSpend
```

---

## Step 2: Start the Backend

Open a terminal and move into the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create the `.env` file and add your MongoDB Atlas connection string.

Start the backend:

```bash
node api/index.js
```

The backend should run on:

```text
http://localhost:5000
```

You should see messages similar to:

```text
Server running on port 5000
Connected to MongoDB Atlas
```

---

# 💻 Step 3: Start the Frontend

Open another terminal.

Move to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

If the project uses Vite, use:

```bash
npm run dev
```

The frontend will then open in the browser.

---

# 🔁 Complete Application Flow

The complete working flow of SmartSpend is:

```text
1. User opens the React application.
              ↓
2. User registers or logs in.
              ↓
3. React sends the authentication request.
              ↓
4. Express processes the request.
              ↓
5. Mongoose communicates with MongoDB Atlas.
              ↓
6. MongoDB stores or retrieves the required information.
              ↓
7. Backend sends a JSON response to React.
              ↓
8. React updates the interface.
```

After login:

```text
User
  ↓
Adds an expense
  ↓
React sends POST request
  ↓
Express receives expense information
  ↓
Mongoose saves expense
  ↓
MongoDB Atlas stores expense
  ↓
Backend returns response
  ↓
React updates expense data
  ↓
Home / Dashboard / History display updated information
```

---

# 🧪 Testing

The application was tested locally by:

* Creating user accounts
* Logging in with registered credentials
* Adding expenses
* Checking whether expenses were stored in MongoDB
* Retrieving stored expenses
* Checking spending calculations
* Testing daily filters
* Testing weekly filters
* Testing monthly filters
* Checking dashboard charts
* Testing logout functionality

---

# 🔮 Future Improvements

The project can be further improved by adding:

* Forgot password functionality
* Email-based authentication
* JWT-based authentication
* Password reset through email
* Expense editing and deletion
* Budget setting
* Monthly budget alerts
* Custom expense categories
* More advanced analytics
* Pie charts for category-wise spending
* Export expenses to CSV/PDF
* Responsive mobile design
* Deployment of frontend and backend
* Improved API security
* Stronger input validation
* Better error handling

---

# 🎥 Demo Video

A demonstration video of the SmartSpend application is available through Google Drive.

The video demonstrates:

* User registration
* Login
* Home page
* Adding an expense
* Expense calculations
* Dashboard
* Spending charts
* Spending history
* Filtering expenses
* MongoDB data storage

### Demo Video

**[▶️ View SmartSpend Demo Video on Google Drive](PASTE_YOUR_GOOGLE_DRIVE_VIDEO_LINK_HERE)**

> Make sure the Google Drive sharing permission is set to **Anyone with the link – Viewer** so that others can access the video.

---

# 📌 Key Learning Outcomes

Through this project, I gained practical experience in:

* React.js development
* Component-based UI development
* React Router
* React Context API
* REST API development
* Node.js
* Express.js
* MongoDB
* MongoDB Atlas
* Mongoose
* CRUD operations
* API integration
* Authentication
* Password hashing
* Data visualization
* Git and GitHub
* Frontend-backend integration
* Environment variables
* Debugging and troubleshooting

---

# 👩‍💻 Author

**Taizeeba Walele**

SmartSpend was developed as a full-stack web development project to gain practical experience in frontend development, backend API development, database integration, authentication, and data visualization.
