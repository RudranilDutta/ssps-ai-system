const db = require("../config/db");

exports.getClassAnalytics = (req, res) => {
  const query = `
    SELECT 
      u.id AS user_id,
      u.name,
      AVG(m.total) AS average_score
    FROM users u
    JOIN students s ON u.id = s.user_id
    JOIN marks m ON s.id = m.student_id
    WHERE u.role = 'student'
    GROUP BY u.id
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.json({ message: "No student data found" });
    }

    const overallAverage =
      results.reduce((sum, student) => sum + student.average_score, 0) /
      results.length;

    const sortedStudents = results.sort(
      (a, b) => b.average_score - a.average_score
    );

    const enrichedData = sortedStudents.map((student) => {
      let risk = "low";
      if (student.average_score < 60) risk = "high";
      else if (student.average_score < 75) risk = "medium";

      return {
        ...student,
        average_score: Number(student.average_score).toFixed(2),
        risk_level: risk
      };
    });

    res.json({
      total_students: enrichedData.length,
      class_average: overallAverage.toFixed(2),
      top_performer: enrichedData[0],
      students: enrichedData
    });
  });
};
