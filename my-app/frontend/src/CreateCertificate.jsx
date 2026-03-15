import { useState } from "react";
import axios from "axios";

const CreateCertificate = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    course: "",
    year: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/certificates/create",
        formData
      );

      alert(
        "Certificate Created ✅ ID: " + res.data.certificateId
      );

      setFormData({
        studentName: "",
        email: "",
        course: "",
        year: ""
      });

    } catch (error) {
      setMessage("Error creating certificate");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Create Certificate</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={formData.studentName}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={formData.course}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="number"
          name="year"
          placeholder="Year"
          value={formData.year}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Create Certificate</button>

      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default CreateCertificate;