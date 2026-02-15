import React, { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import Layout from "../components/Layout";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody
} from "@mui/material";

function AdminDashboard({ toggleTheme }) {

  const [users, setUsers] = useState([]);
  const [subjectName, setSubjectName] = useState("");
  const [semester, setSemester] = useState("");

  const [marksData, setMarksData] = useState({
    student_id: "",
    subject_id: "",
    internal_marks: "",
    external_marks: "",
    semester: ""
  });

  const token = localStorage.getItem("token");

  /* ===============================
     FETCH USERS
  =============================== */

  const fetchUsers = useCallback(() => {
    api.get("/admin/users", {
      headers: { Authorization: "Bearer " + token }
    })
    .then(res => setUsers(res.data))
    .catch(err => console.error(err));
  }, [token]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  /* ===============================
     ADD SUBJECT
  =============================== */

  const handleAddSubject = () => {
    api.post(
      "/admin/add-subject",
      {
        subject_name: subjectName,
        semester: semester
      },
      {
        headers: { Authorization: "Bearer " + token }
      }
    )
    .then(() => {
      alert("Subject Added Successfully");
      setSubjectName("");
      setSemester("");
    })
    .catch(err => console.error(err));
  };

  /* ===============================
     ADD MARKS
  =============================== */

  const handleAddMarks = () => {
    api.post(
      "/admin/add-marks",
      marksData,
      {
        headers: { Authorization: "Bearer " + token }
      }
    )
    .then(() => {
      alert("Marks Added Successfully");
      setMarksData({
        student_id: "",
        subject_id: "",
        internal_marks: "",
        external_marks: "",
        semester: ""
      });
    })
    .catch(err => console.error(err));
  };

  return (
    <Layout toggleTheme={toggleTheme}>
      <Container>

        <Typography variant="h4" sx={{ mb: 3 }}>
          Admin Dashboard
        </Typography>

        {/* ================= USERS TABLE ================= */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6">All Users</Typography>

            <Table sx={{ mt: 2 }}>
              <TableHead>
                <TableRow>
                  <TableCell><strong>ID</strong></TableCell>
                  <TableCell><strong>Name</strong></TableCell>
                  <TableCell><strong>Email</strong></TableCell>
                  <TableCell><strong>Role</strong></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {users.map(user => (
                  <TableRow key={user.id}>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                  </TableRow>
                ))}
              </TableBody>

            </Table>

          </CardContent>
        </Card>

        <Grid container spacing={3}>

          {/* ================= ADD SUBJECT ================= */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">Add Subject</Typography>

                <TextField
                  fullWidth
                  label="Subject Name"
                  margin="normal"
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                />

                <TextField
                  fullWidth
                  label="Semester"
                  margin="normal"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                />

                <Button
                  variant="contained"
                  sx={{ mt: 2 }}
                  onClick={handleAddSubject}
                >
                  Add Subject
                </Button>

              </CardContent>
            </Card>
          </Grid>

          {/* ================= ADD MARKS ================= */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">Add Marks</Typography>

                <TextField
                  fullWidth
                  label="Student ID"
                  margin="normal"
                  value={marksData.student_id}
                  onChange={(e) =>
                    setMarksData({ ...marksData, student_id: e.target.value })
                  }
                />

                <TextField
                  fullWidth
                  label="Subject ID"
                  margin="normal"
                  value={marksData.subject_id}
                  onChange={(e) =>
                    setMarksData({ ...marksData, subject_id: e.target.value })
                  }
                />

                <TextField
                  fullWidth
                  label="Internal Marks"
                  margin="normal"
                  value={marksData.internal_marks}
                  onChange={(e) =>
                    setMarksData({ ...marksData, internal_marks: e.target.value })
                  }
                />

                <TextField
                  fullWidth
                  label="External Marks"
                  margin="normal"
                  value={marksData.external_marks}
                  onChange={(e) =>
                    setMarksData({ ...marksData, external_marks: e.target.value })
                  }
                />

                <TextField
                  fullWidth
                  label="Semester"
                  margin="normal"
                  value={marksData.semester}
                  onChange={(e) =>
                    setMarksData({ ...marksData, semester: e.target.value })
                  }
                />

                <Button
                  variant="contained"
                  sx={{ mt: 2 }}
                  onClick={handleAddMarks}
                >
                  Add Marks
                </Button>

              </CardContent>
            </Card>
          </Grid>

        </Grid>

      </Container>
    </Layout>
  );
}

export default AdminDashboard;
