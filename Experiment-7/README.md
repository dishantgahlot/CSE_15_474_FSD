# Experiment 7 – MongoDB Installation and Database Setup

## Aim

To install MongoDB (locally or via MongoDB Atlas) and create a database named `studentDB` with a `students` collection.

## Objective

To set up MongoDB environment and prepare the database for CRUD operations in subsequent experiments.

## Options for MongoDB Setup

### Option 1: MongoDB Atlas (Cloud - Recommended)

1. **Create Account**: Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free account
2. **Create Cluster**: 
   - Choose "FREE" tier (M0 Sandbox)
   - Select cloud provider (AWS, Google Cloud, or Azure)
   - Choose region closest to you
   - Click "Create Cluster"
3. **Database Access**:
   - Go to "Database Access" under Security
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create username/password (save these!)
   - Set privileges to "Read and write to any database"
4. **Network Access**:
   - Go to "Network Access" under Security
   - Click "Add IP Address"
   - Choose "Allow Access from Anywhere" (0.0.0.0/0) for development
5. **Get Connection String**:
   - Go to "Clusters" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

### Option 2: Local MongoDB Installation (Windows)

1. **Download**: Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. **Install**:
   - Run the installer
   - Choose "Complete" installation
   - Check "Install MongoDB as a Service"
   - Check "Install MongoDB Compass" (GUI tool)
3. **Verify Installation**:
   ```powershell
   mongod --version
   mongo --version
   ```
4. **Start MongoDB Service** (if not auto-started):
   ```powershell
   net start MongoDB
   ```

### Option 3: Local MongoDB Installation (macOS/Linux)

```bash
# macOS (Homebrew)
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Ubuntu/Debian
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Creating studentDB Database and students Collection

### Using MongoDB Shell (mongosh)

```bash
# Connect to local MongoDB
mongosh

# Or connect to Atlas (replace with your connection string)
mongosh "mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/"
```

### Database and Collection Creation

```javascript
// Switch to studentDB (creates it if not exists)
use studentDB

// Create students collection (explicit creation)
db.createCollection("students")

// Verify
show dbs
show collections

// Insert a test document to verify
db.students.insertOne({
    name: "Test Student",
    age: 20,
    email: "test@example.com",
    course: "Computer Science"
})

// Verify insertion
db.students.find()
```

### Using MongoDB Compass (GUI)

1. Open MongoDB Compass
2. Connect using your connection string (local: `mongodb://localhost:27017`)
3. Click "Create Database"
4. Database name: `studentDB`
5. Collection name: `students`
6. Click "Create Database"

## Connection String Formats

### Local MongoDB
```
mongodb://localhost:27017/studentDB
```

### MongoDB Atlas
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/studentDB?retryWrites=true&w=majority
```

## Next Steps

After setup, proceed to Experiment-8 to perform CRUD operations on the `students` collection.

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Connection refused | Ensure MongoDB service is running |
| Authentication failed | Check username/password in Atlas Database Access |
| Network timeout | Check Atlas Network Access (allow 0.0.0.0/0) |
| mongosh not found | Add MongoDB to PATH or use full path |

## Learning Outcome

This experiment covers:
- MongoDB installation options (local vs cloud)
- Database and collection creation
- Connection string configuration
- Basic MongoDB shell operations