const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const multer = require("multer");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Root@123",
  database: "job_portal"
});

db.connect(err => {
  if (err) console.log(err);
  else console.log("MySQL Connected");
});


// ✅ Multer Setup (PDF only)
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"), false);
    }
  }
});


// ================= ROUTES =================

// ✅ Register
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password],
    () => res.send("Registered Successfully")
  );
});


// ✅ Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (result.length > 0) {
        res.send(result[0]);
      } else {
        res.send({ message: "Invalid login" });
      }
    }
  );
});


// ✅ Add Job
app.post("/addJob", (req, res) => {
  const { title, company, description } = req.body;

  db.query(
    "INSERT INTO jobs (title, company, description) VALUES (?, ?, ?)",
    [title, company, description],
    () => res.send("Job Added Successfully")
  );
});


// ✅ Get Jobs
app.get("/jobs", (req, res) => {
  db.query("SELECT * FROM jobs", (err, result) => {
    res.send(result);
  });
});


// ✅ Apply Job (with PDF upload)
app.post("/apply", (req, res) => {
  upload.single("resume")(req, res, function (err) {

    if (err) {
      return res.send(err.message);
    }

    if (!req.file) {
      return res.send("No file uploaded");
    }

    const { user_id, job_id } = req.body;
    const resume = req.file.filename;

    db.query(
      "INSERT INTO applications (user_id, job_id, resume) VALUES (?, ?, ?)",
      [user_id, job_id, resume],
      () => res.send("Applied Successfully")
    );
  });
});


// ✅ Start Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});