
import React, { useState } from "react";
import "./Form.css";

function AdmissionForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dob: "",
    gender: "",
    phone: "",
    city: "",
    course: ""
  });

  const [savedData, setSavedData] = useState(null); // 👈 NEW

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedData(formData); // 👈 save data
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>Student Admission Form</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your name.." onChange={handleChange} />
          <input type="email" name="email" placeholder="Your email id.." onChange={handleChange} />
          <input type="date" name="dob" onChange={handleChange} />

          <select name="gender" onChange={handleChange}>
            <option value="">--Select Gender--</option>
            <option>Male</option>
            <option>Female</option>
          </select>

          <input type="text" name="phone" placeholder="Your phone number.." onChange={handleChange} />

          <select name="city" onChange={handleChange}>
            <option value="">--Select City--</option>
            <option>Lahore</option>
            <option>Karachi</option>
            <option>Islamabad</option>
          </select>

          <select name="course" onChange={handleChange}>
            <option value="">--Select Course--</option>
            <option>Web Development</option>
            <option>Graphic Design</option>
            <option>Digital Marketing</option>
          </select>

          <button type="submit">Submit</button>
        </form>

        {/* 🔥 DATA SHOW SECTION */}
        {savedData && (
          <div className="result">
            <h3>Saved Form Data:</h3>
            <p><b>Name:</b> {savedData.name}</p>
            <p><b>Email:</b> {savedData.email}</p>
            <p><b>DOB:</b> {savedData.dob}</p>
            <p><b>Gender:</b> {savedData.gender}</p>
            <p><b>Phone:</b> {savedData.phone}</p>
            <p><b>City:</b> {savedData.city}</p>
            <p><b>Course:</b> {savedData.course}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdmissionForm;