import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AdminDashboard() {

  const navigate = useNavigate();

  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [file, setFile] = useState(null);

  const [creating, setCreating] = useState(false);
  const [uploading, setUploading] = useState(false);

  const createCertificate = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Session expired. Please login again ❌");
      navigate("/login");
      return;
    }

    if (!studentName || !email || !course) {
      alert("Please fill all fields ❌");
      return;
    }

    try {

      setCreating(true);

      const res = await fetch("http://127.0.0.1:5000/api/certificate/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          studentName,
          email,
          course
        })
      });

      const data = await res.json();

      if (res.ok) {

        alert(
          "Certificate Created Successfully ✅\nCertificate ID: " +
          data.certificateId
        );

        navigate(`/verify?id=${data.certificateId}`);

        setStudentName("");
        setEmail("");
        setCourse("");

      } else {
        alert(data.message || "Failed to create certificate ❌");
      }

    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }

    setCreating(false);
  };

  const handleBulkUpload = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Session expired. Please login again ❌");
      navigate("/login");
      return;
    }

    if (!file) {
      alert("Please select Excel file ❌");
      return;
    }

    try {

      setUploading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(
        "http://127.0.0.1:5000/api/certificate/bulk-upload",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert(`Upload Successful ✅ Total Certificates: ${data.totalInserted}`);
        setFile(null);
      } else {
        alert(data.message || "Upload failed ❌");
      }

    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }

    setUploading(false);
  };

  return (

    <div
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#6a11cb,#2575fc)"
  }}
>

      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "12px",
          width: "350px",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.25)"
        }}
      >

        <h2>Admin Dashboard</h2>

        <h3>Create Certificate</h3>

        <input
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          style={{
            width: "90%",
            padding: "10px",
            marginBottom: "10px",
            display: "block",
            margin: "auto"
          }}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "90%",
            padding: "10px",
            marginBottom: "10px",
            display: "block",
            margin: "auto"
          }}
        />

        <input
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={{
            width: "90%",
            padding: "10px",
            marginBottom: "15px",
            display: "block",
            margin: "auto"
          }}
        />

        <button
          onClick={createCertificate}
          style={{
            display: "block",
            margin: "auto",
            padding: "10px 20px",
            cursor: "pointer"
          }}
        >
          {creating ? "Creating..." : "Create Certificate"}
        </button>

        <br /><br />

        <h3>Bulk Upload Excel</h3>

        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={(e) => setFile(e.target.files[0])}
          style={{
            display: "block",
            margin: "auto"
          }}
        />

        <br />

        <button
          onClick={handleBulkUpload}
          style={{
            display: "block",
            margin: "auto",
            padding: "10px 20px",
            cursor: "pointer"
          }}
        >
          {uploading ? "Uploading..." : "Upload Excel"}
        </button>

      </div>

    </div>

  );
}

export default AdminDashboard;