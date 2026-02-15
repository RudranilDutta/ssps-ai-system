const db = require("../config/db");

/* ===============================
   STUDENT PERFORMANCE ANALYTICS
================================= */

exports.getStudentPerformance = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT 
      s.id AS student_id,
      sub.subject_name,
      m.internal_marks,
      m.external_marks,
      m.total,
      m.semester,
      a.attendance_percentage
    FROM students s
    JOIN users u ON s.user_id = u.id
    JOIN marks m ON s.id = m.student_id
    JOIN subjects sub ON m.subject_id = sub.id
    LEFT JOIN attendance a 
      ON s.id = a.student_id AND sub.id = a.subject_id
    WHERE u.id = ?
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Database error",
        error: err
      });
    }

    if (results.length === 0) {
      return res.json({
        message: "No performance data found"
      });
    }

    const average =
      results.reduce((sum, item) => sum + item.total, 0) /
      results.length;

    const gpa = (average / 10).toFixed(2);

    let riskLevel = "low";
    if (average < 60) riskLevel = "high";
    else if (average < 75) riskLevel = "medium";

    const performanceData = results.map((item) => ({
      subject: item.subject_name,
      semester: item.semester,
      internal_marks: item.internal_marks,
      external_marks: item.external_marks,
      total: item.total,
      attendance: item.attendance_percentage
    }));

    res.json({
      student_id: userId,
      average_score: average.toFixed(2),
      gpa,
      risk_level: riskLevel,
      total_subjects: results.length,
      performance_data: performanceData
    });
  });
};


/* ===============================
   AI PREDICTION ENGINE
================================= */

exports.predictPerformance = (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT 
      AVG(m.total) AS avg_score,
      AVG(a.attendance_percentage) AS avg_attendance
    FROM students s
    JOIN marks m ON s.id = m.student_id
    LEFT JOIN attendance a ON s.id = a.student_id
    WHERE s.user_id = ?
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Prediction error",
        error: err
      });
    }

    const avgScore = results[0].avg_score || 0;
    const avgAttendance = results[0].avg_attendance || 0;

    // 🔮 Predictive Formula (Upgradeable to ML model later)
    let predictedGPA =
      (avgScore * 0.7 + avgAttendance * 0.3) / 10;

    let futureRisk = "low";
    if (predictedGPA < 6) futureRisk = "high";
    else if (predictedGPA < 7.5) futureRisk = "medium";

    res.json({
      predicted_gpa: predictedGPA.toFixed(2),
      future_risk: futureRisk
    });
  });
};
