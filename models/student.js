const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  age:{
    type:Number
  }
});

const Student = mongoose.model("Student", StudentSchema);

module.exports = Student;
