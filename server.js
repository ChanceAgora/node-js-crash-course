import http from 'http';

const PORT = Number(process.env.PORT);

const server = http.createServer((req, res) => {
	try {
		if (req.method == 'GET') {
			if (req.url == '/') {
				res.writeHead(200, { 'Content-Type': 'text/html' });
				res.end('<h1>HOME PAGE</h1>');
			} else if (req.url == '/about') {
				res.writeHead(200, { 'Content-Type': 'text/html' });
				res.end('<h1>ABOUT PAGE</h1>');
			} else {
				res.writeHead(404, { 'Content-Type': 'text/html' });
				res.end('<h1>PAGE NOT FOUND</h1>');
			}
		} else {
			throw new Error('Method not allowed');
		}
	} catch (error) {
		res.writeHead(404, { 'Content-Type': 'text/html' });
		res.end(`${error}\n`);
	}
});

server.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
