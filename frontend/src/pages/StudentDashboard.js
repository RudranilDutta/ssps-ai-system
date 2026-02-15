import React, { useEffect, useState } from "react";
import api from "../api/axios";
import Layout from "../components/Layout";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function StudentDashboard({ toggleTheme }) {
  const [data, setData] = useState(null);
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    api.get("/student/performance", {
      headers: { Authorization: "Bearer " + token }
    }).then(res => setData(res.data));

    api.get("/student/predict", {
      headers: { Authorization: "Bearer " + token }
    }).then(res => setPrediction(res.data));

  }, []);

  if (!data) return <Typography sx={{ mt: 4 }}>Loading...</Typography>;

  const riskColor =
    data.risk_level === "high"
      ? "error"
      : data.risk_level === "medium"
      ? "warning"
      : "success";

  const futureRiskColor =
    prediction?.future_risk === "high"
      ? "error"
      : prediction?.future_risk === "medium"
      ? "warning"
      : "success";

  return (
    <Layout toggleTheme={toggleTheme}>
      <Container>

        <Typography variant="h4" sx={{ mb: 3 }}>
          Student Performance Dashboard
        </Typography>

        <Grid container spacing={3}>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Average Score</Typography>
                <Typography variant="h4">
                  {data.average_score}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">GPA</Typography>
                <Typography variant="h4">
                  {data.gpa}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Current Risk</Typography>
                <Chip
                  label={data.risk_level.toUpperCase()}
                  color={riskColor}
                />
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card sx={{ backgroundColor: "#e0f2fe" }}>
              <CardContent>
                <Typography variant="h6">🔮 Predicted GPA</Typography>
                <Typography variant="h4">
                  {prediction?.predicted_gpa || "--"}
                </Typography>
                <Chip
                  label={
                    prediction?.future_risk
                      ? prediction.future_risk.toUpperCase()
                      : "PREDICTING"
                  }
                  color={futureRiskColor}
                  sx={{ mt: 1 }}
                />
              </CardContent>
            </Card>
          </Grid>

        </Grid>

        <Typography variant="h5" sx={{ mt: 5 }}>
          Subject Performance
        </Typography>

        <Card sx={{ mt: 2 }}>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={data.performance_data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#2563eb"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

      </Container>
    </Layout>
  );
}

export default StudentDashboard;
