const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/employeesDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}); 

// Schema
const employeeSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  staffId: String,
  mobileNumber: String,
  email: String,
  dateOfBirth: String,
  dateOfJoining: String,
  gender: String,
  picture: String,
  assignRole: String,
});

const Employee = mongoose.model('Employee', employeeSchema);

// Routes   
app.get('/api/employees', async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

app.post('/api/employees', async (req, res) => {
  const newEmployee = new Employee(req.body);
  await newEmployee.save();
  res.json(newEmployee);
});

app.put('/api/employees/:id', async (req, res) => {
  const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedEmployee);
});

app.delete('/api/employees/:id', async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: 'Employee deleted successfully' });
});

// Server Start
app.listen(5000, () => {
  console.log('Server is running on port 5000');
});
