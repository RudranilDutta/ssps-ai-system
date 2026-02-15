import React, { useEffect, useState } from "react";
import api from "../api/axios";
import Layout from "../components/Layout";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody
} from "@mui/material";

function FacultyDashboard({ toggleTheme }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    api.get("/faculty/analytics", {
      headers: { Authorization: "Bearer " + token }
    }).then(res => setData(res.data));

  }, []);

  if (!data) return <Typography sx={{ mt: 4 }}>Loading...</Typography>;

  return (
    <Layout toggleTheme={toggleTheme}>
      <Container>

        <Typography variant="h4" sx={{ mb: 3 }}>
          Faculty Analytics Dashboard
        </Typography>

        <Grid container spacing={3}>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">Total Students</Typography>
                <Typography variant="h4">
                  {data.total_students}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">Class Average</Typography>
                <Typography variant="h4">
                  {data.class_average}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">Top Performer</Typography>
                <Typography variant="h6">
                  {data.top_performer?.name || "N/A"}
                </Typography>
                <Chip
                  label={
                    data.top_performer?.risk_level
                      ? data.top_performer.risk_level.toUpperCase()
                      : ""
                  }
                  color={
                    data.top_performer?.risk_level === "high"
                      ? "error"
                      : data.top_performer?.risk_level === "medium"
                      ? "warning"
                      : "success"
                  }
                  sx={{ mt: 1 }}
                />
              </CardContent>
            </Card>
          </Grid>

        </Grid>

        <Typography variant="h5" sx={{ mt: 5 }}>
          Student Ranking
        </Typography>

        <Card sx={{ mt: 2 }}>
          <CardContent>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Rank</strong></TableCell>
                  <TableCell><strong>Name</strong></TableCell>
                  <TableCell><strong>Average</strong></TableCell>
                  <TableCell><strong>Risk</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.students.map((student, index) => (
                  <TableRow key={student.user_id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.average_score}</TableCell>
                    <TableCell>
                      <Chip
                        label={student.risk_level.toUpperCase()}
                        color={
                          student.risk_level === "high"
                            ? "error"
                            : student.risk_level === "medium"
                            ? "warning"
                            : "success"
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

      </Container>
    </Layout>
  );
}

export default FacultyDashboard;
