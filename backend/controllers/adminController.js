const db = require("../config/db");

/* ===============================
   GET ALL USERS
================================= */

exports.getAllUsers = (req, res) => {
  const query = `
    SELECT id, name, email, role, created_at
    FROM users
    ORDER BY created_at DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }

    res.json(results);
  });
};


/* ===============================
   ADD SUBJECT
================================= */

exports.addSubject = (req, res) => {
  const { subject_name, semester } = req.body;

  const query = `
    INSERT INTO subjects (subject_name, semester)
    VALUES (?, ?)
  `;

  db.query(query, [subject_name, semester], (err) => {
    if (err) {
      return res.status(500).json({ message: "Error adding subject", error: err });
    }

    res.json({ message: "Subject added successfully" });
  });
};


/* ===============================
   ADD MARKS
================================= */

exports.addMarks = (req, res) => {
  const {
    student_id,
    subject_id,
    internal_marks,
    external_marks,
    semester
  } = req.body;

  const total = Number(internal_marks) + Number(external_marks);

  const query = `
    INSERT INTO marks 
    (student_id, subject_id, internal_marks, external_marks, total, semester)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [student_id, subject_id, internal_marks, external_marks, total, semester],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Error adding marks", error: err });
      }

      res.json({ message: "Marks added successfully" });
    }
  );
};
