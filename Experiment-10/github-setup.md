# Experiment 10 – Pushing MongoDB + Express Project to GitHub

## Aim

To push the complete MongoDB + Express project to GitHub with proper documentation, .gitignore, and clean folder structure.

## Objective

To learn best practices for:
- Creating a professional README.md
- Configuring .gitignore for Node.js projects
- Organizing a clean folder structure
- Pushing to GitHub with proper commit messages

## Prerequisites

- Git installed and configured
- GitHub account
- Project completed (Experiments 6-9)

## Step-by-Step Guide

### 1. Initialize Git Repository (if not already done)

```bash
# From project root (CSE_15_474_FSD)
git init

# Configure user (if not done globally)
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### 2. Verify .gitignore

Ensure the root `.gitignore` includes:

```gitignore
# Dependencies
node_modules/
**/node_modules/

# Environment variables
.env
.env.local
.env.*.local

# Build outputs
build/
dist/
**/build/
**/dist/

# Logs
npm-debug.log*
yarn-debug.log*
*.log

# IDE/Editor
.vscode/
.idea/
*.swp
*.swo

# OS files
.DS_Store
Thumbs.db

# Testing
coverage/

# TypeScript
*.tsbuildinfo

# Local configs
*.local
.cache/
.temp/
.tmp/
```

### 3. Create Comprehensive README.md

Create a main `README.md` at the project root with:

- Project title and description
- Table of contents
- Installation instructions
- Usage examples
- API documentation
- Experiment summaries
- License

### 4. Clean Folder Structure

Ensure your project has this structure:

```
CSE_15_474_FSD/
├── .gitignore
├── README.md                 # Main project README
├── package.json              # Project dependencies
├── Experiment-1/
├── Experiment-2/
├── Experiment-3/
├── Experiment-4/
├── Experiment-5/
├── Experiment-6/             # Express HTML Server
│   ├── exp6.js
│   ├── views/
│   │   ├── index.html
│   │   ├── about.html
│   │   └── contact.html
│   ├── public/
│   │   └── style.css
│   └── README.md
├── Experiment-7/             # MongoDB Setup
│   ├── setup-db.js
│   └── README.md
├── Experiment-8/             # MongoDB CRUD
│   ├── exp8.js
│   └── README.md
├── Experiment-9/             # REST API
│   ├── exp9.js
│   ├── test-api.js
│   └── README.md
└── Experiment-10/            # GitHub Setup
    ├── github-setup.md
    └── README.md
```

### 5. Create package.json

```bash
# From project root
npm init -y

# Install dependencies
npm install express mongodb
```

### 6. Stage and Commit

```bash
# Check status
git status

# Add all files
git add .

# Or add selectively
git add .gitignore README.md package.json Experiment-*/

# Commit with descriptive message
git commit -m "feat: Complete MongoDB + Express project with Experiments 6-10

- Experiment 6: Express.js server serving HTML files with fs module
- Experiment 7: MongoDB installation guide and database setup script
- Experiment 8: MongoDB CRUD operations (insert, find, update, delete)
- Experiment 9: REST API with Express + MongoDB (full CRUD endpoints)
- Experiment 10: GitHub push documentation and project structure

Includes: Proper .gitignore, comprehensive READMEs, clean folder structure"
```

### 7. Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click "+" → "New repository"
3. Repository name: `CSE_15_474_FSD` (or your preferred name)
4. Description: "MongoDB + Express.js experiments for CSE 15-474 FSD course"
5. Choose Public or Private
6. **DO NOT** initialize with README, .gitignore, or license (we have our own)
7. Click "Create repository"

### 8. Connect and Push

```bash
# Add remote origin (replace with your GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/CSE_15_474_FSD.git

# Verify remote
git remote -v

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### 9. Verify on GitHub

1. Refresh your GitHub repository page
2. Check all files are present
3. Verify README.md renders correctly
4. Check Experiments 6-10 folders exist

## Best Practices

### Commit Message Format

Use conventional commits:
```
<type>(<scope>): <description>

Types: feat, fix, docs, style, refactor, test, chore
```

Examples:
- `feat(api): add student CRUD endpoints`
- `docs(readme): update installation instructions`
- `fix(db): handle connection timeout errors`
- `chore(deps): update express to v4.18`

### Branch Strategy

```
main (production-ready)
├── develop (integration branch)
│   ├── feature/experiment-6-html-server
│   ├── feature/experiment-7-mongodb-setup
│   ├── feature/experiment-8-crud-operations
│   └── feature/experiment-9-rest-api
```

### GitHub Features to Enable

1. **Issues** - For bug reports and feature requests
2. **Projects** - For task tracking
3. **Wiki** - For additional documentation
4. **Actions** - For CI/CD (optional)
5. **Dependabot** - For security updates

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `remote origin already exists` | `git remote remove origin` then re-add |
| `rejected - fetch first` | `git pull origin main --rebase` then push |
| `large file rejected` | Check .gitignore for node_modules, use Git LFS for large files |
| `authentication failed` | Use Personal Access Token (PAT) instead of password |

## Creating a Personal Access Token (GitHub)

1. Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Select scopes: `repo`, `workflow`, `write:packages`
4. Copy token and use as password when pushing

```bash
git push -u origin main
# Username: YOUR_USERNAME
# Password: YOUR_PAT_TOKEN
```

## Post-Push Checklist

- [ ] Repository visible on GitHub
- [ ] All experiment folders present
- [ ] README.md renders with proper formatting
- [ ] .gitignore excludes node_modules
- [ ] No sensitive data (passwords, tokens) in commits
- [ ] License file added (MIT recommended)
- [ ] Topics/tags added to repository
- [ ] Description and website URL set

## Learning Outcome

This experiment covers:
- Git initialization and configuration
- Professional .gitignore setup for Node.js
- Comprehensive README documentation
- Clean project organization
- GitHub repository creation and management
- Proper commit message conventions
- Collaboration-ready repository setup