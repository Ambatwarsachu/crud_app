import React, { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Table,
  TableBody,
  TableCell,
  TableContainer, 
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import axios from "axios";

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "Male",
    birthDate: "",
    country: "",
  });

  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (editingId) {
      await axios.put(`http://localhost:5000/users/${editingId}`, formData);
    } else {
      await axios.post("http://localhost:5000/users", formData);
    }
    fetchUsers();
    setFormData({ name: "", age: "", gender: "Male", birthDate: "", country: "" });
    setEditingId(null);
  };

  const handleEdit = (user) => {
    setFormData(user);
    setEditingId(user._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/users/${id}`);
    fetchUsers();
  };

  return (
    <Container>
      <h2>User Information Form</h2>
      <FormLabel>Name</FormLabel>
      <TextField label="Name" name="name" value={formData.name} onChange={handleChange} fullWidth margin="normal" />
      <FormLabel>Age</FormLabel>
      <TextField label="Age" name="age" value={formData.age} onChange={handleChange} fullWidth margin="normal" />

      <FormLabel component="legend">Gender</FormLabel>
      <RadioGroup row name="gender" value={formData.gender} onChange={handleChange}>
        <FormControlLabel value="Male" control={<Radio />} label="Male" />
        <FormControlLabel value="Female" control={<Radio />} label="Female" />
      </RadioGroup>

      <FormLabel>Birth Date</FormLabel>
      <TextField label="Birth Date" name="birthDate" type="date" value={formData.birthDate} onChange={handleChange} fullWidth margin="normal" InputLabelProps={{ shrink: true }} />

      <FormLabel>Country</FormLabel>
      <FormControl fullWidth margin="normal">
        <InputLabel>Country</InputLabel>
        <Select name="country" value={formData.country} onChange={handleChange}>
          <MenuItem value="India">India</MenuItem>
          <MenuItem value="USA">USA</MenuItem>
          <MenuItem value="Canada">Canada</MenuItem>
        </Select>
      </FormControl>

      <Button variant="contained" color="primary" onClick={handleSubmit}>
        {editingId ? "Update" : "Submit"}
      </Button>

      <h2>User Records</h2>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell>Birth Date</TableCell>
              <TableCell>Country</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user._id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.age}</TableCell>
                <TableCell>{user.gender}</TableCell>
                <TableCell>{user.birthDate}</TableCell>
                <TableCell>{user.country}</TableCell>
                <TableCell>
                  <Button onClick={() => handleEdit(user)} color="primary">Edit</Button>
                  <Button onClick={() => handleDelete(user._id)} color="secondary">Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default App;
