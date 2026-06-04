const express = require("express");
const session = require("express-session");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcrypt");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static("public"));

app.use(
  session({
    secret: "secure-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 3600000
    }
  })
);

const db = new sqlite3.Database("users.db");

db.run(`
CREATE TABLE IF NOT EXISTS users(
id INTEGER PRIMARY KEY AUTOINCREMENT,
username TEXT UNIQUE,
password TEXT
)
`);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views/login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "views/register.html"));
});

app.get("/dashboard", (req, res) => {

  if (!req.session.user) {
    return res.redirect("/");
  }

  res.sendFile(path.join(__dirname, "views/dashboard.html"));
});

app.post("/register", async (req, res) => {

  const { username, password } = req.body;

  try {

    const hashedPassword =
      await bcrypt.hash(password, 10);

    db.run(
      "INSERT INTO users(username,password) VALUES (?,?)",
      [username, hashedPassword],

      function (err) {

        if (err) {
          return res.redirect(
            "/register?error=exists"
          );
        }

        res.redirect(
          "/?success=registered"
        );
      }
    );

  } catch {

    res.redirect(
      "/register?error=exists"
    );
  }
});

app.post("/login", (req, res) => {

  const { username, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE username=?",
    [username],

    async (err, user) => {

      if (!user) {
        return res.redirect(
          "/?error=invalid"
        );
      }

      const match =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!match) {
        return res.redirect(
          "/?error=invalid"
        );
      }

      req.session.user =
        user.username;

      res.redirect("/dashboard");
    }
  );
});

app.get("/logout", (req, res) => {

  req.session.destroy(() => {

    res.redirect("/");
  });
});

app.listen(3000, () => {

  console.log(
    "Server Running on Port 3000"
  );
});