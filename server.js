
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const HTML_TYPE = 'text/html; charset=utf-8';
const CSS_TYPE = 'text/css; charset=utf-8';

const INDEX_PAGE = path.join(__dirname, 'views', 'index.html');
const ABOUT_PAGE = path.join(__dirname, 'views', 'about.html');
const CONTACT_PAGE = path.join(__dirname, 'views', 'contact.html');
const NOT_FOUND_PAGE = path.join(__dirname, 'views', '404.html');
const STYLE_FILE = path.join(__dirname, 'public', 'style.css');

const routes = {
'/': { file: INDEX_PAGE, type: HTML_TYPE },
'/about': { file: ABOUT_PAGE, type: HTML_TYPE },
'/contact': { file: CONTACT_PAGE, type: HTML_TYPE },
'/style.css': { file: STYLE_FILE, type: CSS_TYPE },
'/public/style.css': { file: STYLE_FILE, type: CSS_TYPE }
};


function sendFile(res, statusCode, filePath, contentType) {
fs.readFile(filePath, (err, data) => {
if (err) {
console.error('File read error:', err.message);
res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
res.end('500 Internal Server Error');
return;
}
res.writeHead(statusCode, { 'Content-Type': contentType });
res.end(data);
});
}

const server = http.createServer((req, res) => {
console.log(`${req.method} ${req.url}`);

if (req.method !== 'GET') {
res.writeHead(405, {
'Content-Type': 'text/plain; charset=utf-8',
'Allow': 'GET'
});
res.end('405 Method Not Allowed');
return;
}

let pathname = req.url.split('?')[0];

if (pathname.length > 1 && pathname.endsWith('/')) {
pathname = pathname.slice(0, -1);
}

const route = routes[pathname];

if (route) {
sendFile(res, 200, route.file, route.type);
} else {
sendFile(res, 404, NOT_FOUND_PAGE, HTML_TYPE);
}
});

server.listen(PORT, () => {
console.log(`PulseLog server is running at http://localhost:${PORT}`);
});