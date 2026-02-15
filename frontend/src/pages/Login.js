import React, { useState } from "react";
import api from "../api/axios";
import {
  Container,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Box
} from "@mui/material";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        email: email.trim(),
        password: password.trim()
      });

      console.log("Login Success:", res.data);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        console.log("Stored Token:", localStorage.getItem("token"));

        // Force full reload so App.js re-reads token
        window.location.href = "/dashboard";
      } else {
        alert("Login failed. No token received.");
      }

    } catch (err) {
      console.error("Login Error:", err.response?.data || err);
      alert("Invalid credentials or server error.");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Card elevation={4}>
        <CardContent>
          <Typography variant="h4" align="center" gutterBottom>
            Smart Student Performance Analytics System
          </Typography>

          <Typography variant="subtitle1" align="center" gutterBottom>
            Login (Student / Faculty)
          </Typography>

          <Box sx={{ mt: 3 }}>
            <TextField
              fullWidth
              label="Email"
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 3 }}
              onClick={handleLogin}
            >
              Login
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}

export default Login;
