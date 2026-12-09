# Experiment 6 – Express.js Server Serving HTML Files

## Aim

To create a simple Express.js server that serves HTML files using the Node.js `fs` module.

## Objective

To understand how to read and serve static HTML files dynamically using Express.js routes and the file system module.

## Technologies Used

* Node.js
* Express.js
* File System (fs) module
* Path module

## Project Structure

```
Experiment-6/
├── exp6.js           # Main server file
├── views/            # HTML templates
│   ├── index.html    # Home page
│   ├── about.html    # About page
│   └── contact.html  # Contact page
├── public/           # Static assets
│   └── style.css     # Styling
└── README.md
```

## Files

* `exp6.js` – Main Express server with routes for `/`, `/about`, `/contact`
* `views/index.html` – Home page
* `views/about.html` – About page with experiment details
* `views/contact.html` – Contact page with form
* `public/style.css` – Shared styling for all pages

## Description

This experiment demonstrates how to:

1. Set up an Express.js server
2. Use `fs.readFile()` to read HTML files asynchronously
3. Create route handlers for different paths (`/`, `/about`, `/contact`)
4. Serve static assets (CSS) using `express.static()`
5. Handle errors gracefully with proper HTTP status codes

### Routes

| Route | Description |
|-------|-------------|
| `GET /` | Serves `views/index.html` |
| `GET /about` | Serves `views/about.html` |
| `GET /contact` | Serves `views/contact.html` |

## How to Run

From the project root directory:

```bash
# Install dependencies
npm init -y
npm install express

# Run the server
node Experiment-6/exp6.js
```

The server will run at: `http://localhost:3000`

## Testing

Open the following URLs in your browser:

- `http://localhost:3000/` - Home page
- `http://localhost:3000/about` - About page
- `http://localhost:3000/contact` - Contact page

## Expected Result

The server serves different HTML pages for each route, all styled with a shared CSS file. Navigation between pages works via the top menu.

## Learning Outcome

This experiment helps understand:
- How Express.js routing works
- Reading files with the `fs` module
- Serving static assets
- Basic project structure for Express applications