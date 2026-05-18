import express from 'express';
const app = express();

app.get('/', (req, res) => {
  const name = process.env.NAME || 'World';
  console.log(req);
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial; background: #0f0f0f; color: #fff; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
          .card { background: #1a1a1a; padding: 40px; border-radius: 12px; border: 1px solid #333; text-align: center; }
          h1 { color: #4ade80; }
          p { color: #888; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>Hello ${name}!</h1>
          <p>Server is running on port ${process.env.PORT || 8080}</p>
        </div>
      </body>
    </html>
  `);
});

app.get('/auth', (req, res) => {
  const ok = req.headers.authorization === 'Bearer auth';
  res.status(ok ? 200 : 403).send(`
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial; background: #0f0f0f; color: #fff; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
          .card { background: #1a1a1a; padding: 40px; border-radius: 12px; border: 1px solid ${ok ? '#4ade80' : '#f87171'}; text-align: center; }
          h1 { color: ${ok ? '#4ade80' : '#f87171'}; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>${ok ? 'Hell yeah!' : 'Nuhh'}</h1>
          <p>${ok ? 'Access granted' : 'Access denied'}</p>
        </div>
      </body>
    </html>
  `);
});

const port = parseInt(process.env.PORT) || 8080;
app.listen(port, () => {
  console.log(`helloworld: listening on port ${port}`);
});