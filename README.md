# CSE 15-474 FSD - MongoDB + Express.js Experiments

A comprehensive collection of experiments demonstrating Express.js web server development and MongoDB database operations for the Full Stack Development course.

## 📚 Table of Contents

- [Project Overview](#project-overview)
- [Experiments](#experiments)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Project Overview

This repository contains 10 experiments covering the fundamentals of backend development with Node.js, Express.js, and MongoDB:

| Experiment | Topic | Description |
|------------|-------|-------------|
| 1 | Node.js Events & Event Loop | EventEmitter, async execution |
| 2 | File System Operations | Reading/writing files, streams |
| 3 | Modules & NPM | Custom modules, package management |
| 4 | HTTP Module | Raw HTTP server creation |
| 5 | Express.js Routes | GET, POST, PUT, DELETE with Express |
| **6** | **Express.js HTML Server** | **Serving HTML files using fs module** |
| **7** | **MongoDB Setup** | **Installation, database & collection creation** |
| **8** | **MongoDB CRUD** | **Insert, find, update, delete operations** |
| **9** | **REST API** | **Full CRUD REST API with Express + MongoDB** |
| **10** | **GitHub Deployment** | **Professional repo setup and documentation** |

> **Note**: Experiments 1-5 cover Node.js fundamentals. Experiments 6-10 (this project's focus) cover Express.js and MongoDB integration.

## 🛠 Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.x
- **Database**: MongoDB 7.x (Local or Atlas)
- **Driver**: MongoDB Node.js Driver 6.x
- **Language**: JavaScript (ES6+)

## 📦 Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local) or [MongoDB Atlas](https://www.mongodb.com/atlas) account
- [Git](https://git-scm.com/)

### Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/CSE_15_474_FSD.git
cd CSE_15_474_FSD

# Install dependencies
npm install

# Or install specific dependencies
npm install express mongodb
```

### MongoDB Setup

1. **Local MongoDB**: Install and start MongoDB service
   ```bash
   # Windows
   net start MongoDB
   
   # macOS (Homebrew)
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

2. **MongoDB Atlas**: Create cluster and get connection string

3. **Initialize Database** (run once):
   ```bash
   node Experiment-7/setup-db.js
   ```

## 🚀 Usage

### Experiment 6: Express.js HTML Server

```bash
node Experiment-6/exp6.js
# Server at http://localhost:3000
# Routes: /, /about, /contact
```

### Experiment 8: MongoDB CRUD Operations

```bash
node Experiment-8/exp8.js
# Performs: Insert 5 students, find >20, update age, delete one
```

### Experiment 9: REST API Server

```bash
# Terminal 1: Start server
node Experiment-9/exp9.js
# API at http://localhost:3000

# Terminal 2: Run tests
node Experiment-9/test-api.js
```

### API Endpoints (Experiment 9)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/students` | Create new student |
| `GET` | `/students` | List all students (with filters) |
| `GET` | `/students/:id` | Get student by ID |
| `PUT` | `/students/:id` | Update student |
| `DELETE` | `/students/:id` | Delete student |
| `GET` | `/health` | Health check |

#### Example Requests

```bash
# Create student
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","age":21,"email":"john@uni.edu","course":"CS","gpa":3.8}'

# Get all students
curl http://localhost:3000/students

# Get with filters
curl "http://localhost:3000/students?course=CS&minAge=20&limit=5"

# Get by ID
curl http://localhost:3000/students/<ID>

# Update student
curl -X PUT http://localhost:3000/students/<ID> \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","age":22,"email":"john@uni.edu","course":"SE","gpa":3.9}'

# Delete student
curl -X DELETE http://localhost:3000/students/<ID>
```

## 📁 Project Structure

```
CSE_15_474_FSD/
├── .gitignore                    # Git ignore rules
├── README.md                     # This file
├── package.json                  # Project dependencies
│
├── Experiment-1/                 # Node.js Events
├── Experiment-2/                 # File System
├── Experiment-3/                 # Modules & NPM
├── Experiment-4/                 # HTTP Module
├── Experiment-5/                 # Express Routes
│
├── Experiment-6/                 # Express HTML Server
│   ├── exp6.js                   # Main server
│   ├── views/                    # HTML templates
│   │   ├── index.html
│   │   ├── about.html
│   │   └── contact.html
│   ├── public/                   # Static assets
│   │   └── style.css
│   └── README.md
│
├── Experiment-7/                 # MongoDB Setup
│   ├── setup-db.js               # Database initialization
│   └── README.md
│
├── Experiment-8/                 # MongoDB CRUD
│   ├── exp8.js                   # CRUD operations
│   └── README.md
│
├── Experiment-9/                 # REST API
│   ├── exp9.js                   # API server
│   ├── test-api.js               # Test script
│   └── README.md
│
└── Experiment-10/                # GitHub Setup
    ├── github-setup.md           # Deployment guide
    └── README.md
```

## 📖 Experiment Details

### Experiment 6 - Express.js HTML Server
- Serves HTML files using Node.js `fs` module
- Routes: `/` (home), `/about`, `/contact`
- Shared CSS styling via `express.static()`

### Experiment 7 - MongoDB Setup
- Local and Atlas installation guides
- Database (`studentDB`) and collection (`students`) creation
- Programmatic setup script with test data

### Experiment 8 - MongoDB CRUD Operations
- **Create**: Insert 5 student records with `insertMany()`
- **Read**: Find students older than 20 with `$gt` operator
- **Update**: Modify student age using `$set` operator
- **Delete**: Remove student with `deleteOne()`

### Experiment 9 - REST API
- Full CRUD REST endpoints
- Input validation and error handling
- Query filtering (course, age range, pagination)
- Automated test suite

### Experiment 10 - GitHub Deployment
- Professional README documentation
- Comprehensive .gitignore for Node.js
- Clean folder structure
- Git best practices and commit conventions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

Types: feat, fix, docs, style, refactor, test, chore
```

Examples:
- `feat(api): add pagination to student list`
- `fix(db): handle duplicate email error`
- `docs(readme): update API examples`

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Dishant Gahlot** - CSE 15-474 FSD Course

## 🙏 Acknowledgments

- [Express.js](https://expressjs.com/) - Fast, unopinionated web framework
- [MongoDB](https://www.mongodb.com/) - Document database
- [Node.js](https://nodejs.org/) - JavaScript runtime

---

⭐ **Star this repository if you found it helpful!**