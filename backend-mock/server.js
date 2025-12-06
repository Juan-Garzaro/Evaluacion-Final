const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/auth/login', (req, res) => {
  console.log("LLEGA AL BACKEND:", req.body);

  const { email, password } = req.body;

  if (email === 'juangarzaro@udv.edu' && password === '1234') {
    return res.json({ ok: true, token: 'TOKEN123' });
  }

  return res.status(401).json({ ok: false, message: "Credenciales inválidas" });
});

app.listen(3000, () => console.log("Backend mock corriendo en http://localhost:3000"));

