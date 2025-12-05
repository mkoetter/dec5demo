/**
 * Crypto Tracker - Static File Server
 *
 * A minimal Node.js web server with zero external dependencies.
 * Serves static files from the current directory.
 *
 * Usage: node server.js
 * Server runs at: http://localhost:3000
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

// Server configuration
const PORT = 3000;

// MIME type mappings for common file extensions
const contentTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

/**
 * Request handler - serves static files from the current directory
 */
const server = http.createServer((req, res) => {
  // Default to index.html for root path
  const filePath = req.url === '/' ? '/index.html' : req.url;
  const fullPath = path.join(__dirname, filePath);
  const ext = path.extname(fullPath);

  // Read and serve the requested file
  fs.readFile(fullPath, (err, content) => {
    if (err) {
      // File not found - return 404
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    // Serve file with appropriate Content-Type header
    res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'text/plain' });
    res.end(content);
  });
});

// Start the server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
