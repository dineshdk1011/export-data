const express = require("express");
const fs = require("fs");
const path = require("path");
const { format } = require("@fast-csv/format");
const cors = require("cors");
const app = express();
const PORT = 5001;

app.use(cors({
  origin: true, 
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.get("/api/export", (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  
  const filePath = path.join(__dirname, "export.csv");
  const ws = fs.createWriteStream(filePath);
  const csvStream = format({ headers: true });

  csvStream.pipe(ws);
  for (let i = 1; i <= 50000; i++) {
    csvStream.write({
      id: i,
      name: `User ${i}`,
      email: `user${i}@example.com`,
      phone: `987654${String(i).padStart(4, "0")}`,
    });
  }

  csvStream.end();

  ws.on("finish", () => {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="export.csv"');
    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
    fileStream.on('end', () => {
      fs.unlinkSync(filePath);
    });
    
    fileStream.on('error', (err) => {
      console.error('Error streaming file:', err);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      res.status(500).send('Error generating file');
    });
  });
  
  ws.on("error", (err) => {
    console.error('Error writing CSV:', err);
    res.status(500).send('Error generating file');
  });
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
