import express from 'express';
import fs from 'fs';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();
const PORT = 8000;

app.use(cors());
app.use(bodyParser.json());

const file = 'userdata.txt';

app.post('/login', (req, res) => {
  let allData = [];

  
  if (fs.existsSync(file)) {
    const content = fs.readFileSync(file, 'utf8');
    if (content) {
      try {
        const parsed = JSON.parse(content);
      
        allData = Array.isArray(parsed) ? parsed : [parsed];
      } catch (err) {
        console.error("Error parsing JSON, starting fresh");
        allData = [];
      }
    }
  }

  
  allData.push({ ...req.body, timestamp: new Date().toISOString() });


  fs.writeFileSync(file, JSON.stringify(allData, null, 2));

  res.send({ message: "Data received successfully" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
