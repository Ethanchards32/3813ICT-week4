const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());            
app.use(express.json());    


class User {
  constructor(username, birthdate, age, email, password, valid = false) {
    this.username = username;
    this.birthdate = birthdate;
    this.age = age;
    this.email = email;
    this.password = password;
    this.valid = valid;
  }
}

const users = [
  new User('John', '2000-01-01', 25, 'John@email.com', '123'),
  new User('Josh',   '2000-01-01', 24, 'Josh@email.com',   '123'),
  new User('Bob', '2000-01-01', 23, 'Bob@email.com', '123'),
];


app.post('/api/auth', (req, res) => {
  const { email, password,username } = req.body || {};
  const found = users.find(u => u.email === email && u.password === password);//login pwd email
 console.log( email,password,username);
  if (!found) {
    
    return res.json({ valid: false });
  }

  if (found) {
  const safe = {
    username: found.username,
    birthdate: found.birthdate,
    age: found.age,
    email: found.email,
    valid: true
  };
  return res.json(safe);
  }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Auth server running at http://localhost:${PORT}`));
