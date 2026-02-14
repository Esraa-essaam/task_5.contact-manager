require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

const mongoose = require("mongoose");

const Student = require("./models/Student");
const Classroom = require("./models/Classroom");

// DB Connection
async function dbConnection() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/schoolApp");
    console.log("DB connected");
  } catch (error) {
    console.log(error.message);
  }
}

dbConnection();

const PORT = process.env.PORT || 3000;



app.post("/api/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.json({ error: error });
  }
});


app.post("/api/classrooms", async (req, res) => {
  try {
    const classroom = await Classroom.create(req.body);

    res.json({
      success: true,
      data: classroom,
    });
  } catch (error) {
    res.json({ error: error });
  }
});


app.get("/api/classrooms", async (req, res) => {
  try {
    const classrooms = await Classroom.find()
      .populate("students");

    res.json({
      success: true,
      data: classrooms,
    });
  } catch (error) {
    res.json({ error: error });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
