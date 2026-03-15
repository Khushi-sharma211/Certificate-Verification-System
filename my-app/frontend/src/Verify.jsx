import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

function Verify() {

  const [certId, setCertId] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const location = useLocation();

  useEffect(() => {

    const params = new URLSearchParams(location.search);
    const id = params.get("id");

    if (id) {
      setCertId(id);
      verifyCertificate(id);
    }

  }, [location.search]);

  const verifyCertificate = async (idParam) => {

    const id = idParam || certId;

    setError("");
    setCertificate(null);

    if (!id.trim()) {
      setError("Please enter Certificate ID ❌");
      return;
    }

    try {

      setLoading(true);

      const response = await fetch(
        `http://127.0.0.1:5000/api/certificate/verify/${id.trim()}`
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Certificate Not Found ❌");
        setLoading(false);
        return;
      }

      setCertificate(data);
      setLoading(false);

    } catch (err) {
      console.error(err);
      setError("Unable to connect to server ❌");
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      verifyCertificate();
    }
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
          width: "360px",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.25)"
        }}
      >

        <h2>Certificate Verification</h2>

        <input
          type="text"
          placeholder="Enter Certificate ID"
          value={certId}
          onChange={(e) => setCertId(e.target.value)}
          onKeyDown={handleKeyPress}
          style={{
            width: "90%",
            padding: "10px",
            marginBottom: "15px",
            display: "block",
            marginLeft: "auto",
            marginRight: "auto"
          }}
        />

        <button
          onClick={() => verifyCertificate()}
          style={{
            padding: "10px 20px",
            cursor: "pointer",
            marginBottom: "20px"
          }}
        >
          {loading ? "Verifying..." : "Verify"}
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {certificate && (

          <div>

            <h3 style={{ color: "green" }}>Certificate Verified ✅</h3>

            <p><strong>Name:</strong> {certificate.studentName}</p>
            <p><strong>Course:</strong> {certificate.course}</p>
            <p><strong>Email:</strong> {certificate.email}</p>
            <p><strong>Year:</strong> {certificate.year}</p>
            <p><strong>Certificate ID:</strong> {certificate.certificateId}</p>

            <br />

            <a
              href={`http://127.0.0.1:5000/api/certificate/download/${certificate.certificateId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button
                style={{
                  padding: "10px 20px",
                  cursor: "pointer"
                }}
              >
                Download PDF
              </button>
            </a>

          </div>

        )}

      </div>

    </div>

  );
}

export default Verify;