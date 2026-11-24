# Learning Tracker 📚📝

**Learning Tracker** is a full-stack personal study log and productivity application built with Node.js, Express, EJS, and PostgreSQL using Sequelize ORM. It helps students and developers record daily learning sessions, track topics studied, log problems encountered, and set goals for the next day.

---

## 🚀 Features & Functionality

1. **Daily Progress Logging (`/`)**:
   - Web form to log daily learning sessions.
   - Captures date, study duration, topics covered, work completed, challenges/problems faced, and plans for tomorrow.

2. **Full CRUD on Learning Logs (`/progress`)**:
   - **Create**: Add daily progress logs linked to a registered user.
   - **Read (`GET /progress`)**: View all historical learning records in date order with duration badges.
   - **Update (`GET /progress/edit/:id` & `POST /progress/update/:id`)**: Edit and revise any past study entry.
   - **Delete (`POST /progress/delete/:id`)**: Remove entries with deletion confirmation.

3. **Relational Database Model & Associations**:
   - **User Model (`User`)**: Represents learners (`name`, `email`).
   - **Progress Model (`Progress`)**: Represents daily logs (`date`, `studyTime`, `topics`, `workDone`, `problems`, `tomorrow`).
   - **Sequelize Associations**:
     - `User.hasMany(Progress)`
     - `Progress.belongsTo(User)`
     - Automatically manages the foreign key relationship (`userId`).

4. **Auto Database Sync**:
   - Automatically initializes and creates the `Users` and `Progresses` tables upon server boot using `sequelize.sync()`.

---

## 🛠️ Tech Stack

- **Backend**: [Node.js](https://nodejs.org/), [Express.js](https://expressjs.com/) (v5)
- **Templating Engine**: [EJS](https://ejs.co/) (Embedded JavaScript templates)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **ORM**: [Sequelize](https://sequelize.org/) (v6) with `pg` & `pg-hstore`
- **Development Tooling**: [Nodemon](https://nodemon.io/)

---

## 📁 Project Structure

```text
learning_tracker/
├── config/
│   └── db.js               # Sequelize database connection configuration
├── models/
│   ├── progress.js         # Progress model schema
│   └── user.js             # User model schema
├── public/
│   └── style.css           # Styling for forms, cards, and UI
├── views/
│   ├── edit.ejs            # Edit progress entry view
│   ├── index.ejs           # New daily entry form (home page)
│   └── progress.ejs        # All progress entries view
├── app.js                  # Express app setup, associations, & routes
├── package.json            # Dependencies and npm scripts
└── README.md               # Project documentation
```

---

## ⚙️ Prerequisites & Setup

### 1. PostgreSQL Database Setup

Make sure PostgreSQL is running on your machine (default port: `5432`).

Open **SQL Shell (psql)** or **pgAdmin** and create the database:

```sql
CREATE DATABASE learning_tracker;
```

### 2. Configure Database Credentials

The default configuration in [config/db.js](file:///c:/Users/PMLS/Desktop/backendmongo/learning_tracker/config/db.js) connects using:
- **Database Name**: `learning_tracker`
- **User**: `postgres`
- **Password**: `abcd`
- **Host**: `localhost`
- **Port**: `5432`

You can edit [config/db.js](file:///c:/Users/PMLS/Desktop/backendmongo/learning_tracker/config/db.js) directly or set environment variables before running:

```powershell
# Windows PowerShell example:
$env:DB_PASS="your_postgres_password"
$env:DB_USER="postgres"
$env:DB_NAME="learning_tracker"
```

---

## 🏃 How to Run

### 1. Navigate to the project directory:
```bash
cd learning_tracker
```

### 2. Install dependencies (if not already installed):
```bash
npm install
```

### 3. Start the application:

#### Development mode (auto-reload on changes):
```bash
npm run dev
```

#### Production / Standard mode:
```bash
npm start
```

### 4. Open in browser:
Navigate to:
```
http://localhost:3000
```

---

## 🛣️ Application Endpoints

| Method | Route | Description |
|---|---|---|
| `GET` | `/` | Daily progress input form |
| `POST` | `/progress` | Submit new daily study progress entry |
| `GET` | `/progress` | List all historical progress records |
| `GET` | `/progress/edit/:id` | Render edit form for a progress entry |
| `POST` | `/progress/update/:id` | Update an existing progress record |
| `POST` | `/progress/delete/:id` | Delete a progress record |
| `GET` | `/create-user` | Seed helper: creates a sample user |
| `GET` | `/create-progress` | Seed helper: creates a sample progress entry |
