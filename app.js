const http = require('http');

// Maintained by Javeria Razzaq
http.createServer((req, res) => {
  
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Maintained-By': 'Javeria Razzaq',
  });

  res.end('Hello from CI/CD pipeline! - Javeria Razzaq');
})

.listen(3000, () => {
  console.log('Server running on port 3000 (maintained by Javeria Razzaq)');
});
