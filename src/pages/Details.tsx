import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/apiClient";
import "../styles/details.css";

const Details = () => {
  const { cveId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("v3");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await API.get(`/assessment/details/${cveId}/`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchDetails();
  }, [cveId]);

  if (!data) return <p className="loading">Loading...</p>;

  const metrics = data.metrics || {};
  const v3 = metrics.cvss_v3x;
  const v4 = metrics.cvss_v4;

  const getSeverityClass = (severity: string) => {
    switch (severity?.toLowerCase()) {
      case "critical": return "sev critical";
      case "high": return "sev high";
      case "medium": return "sev medium";
      case "low": return "sev low";
      default: return "sev unknown";
    }
  };

  return (
    <div className="details-container">

      {/* BACK */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {/* HEADER */}
      <div className="details-header">
        <h2>{data["CVE ID"]}</h2>

        {(v3 || v4) && (
          <div className={`severity-badge ${getSeverityClass(v3?.severity || v4?.severity)}`}>
            {v3?.severity || v4?.severity}
          </div>
        )}
      </div>

      {/* 🔥 DATE INFO CARDS */}
      <div className="info-grid">

        <div className="info-card">
          <span>Published</span>
          <strong>
            {new Date(data["Published Date"]).toLocaleString()}
          </strong>
        </div>

        <div className="info-card">
          <span>Last Modified</span>
          <strong>
            {new Date(data["Last Modified"]).toLocaleString()}
          </strong>
        </div>

      </div>

      {/* DESCRIPTION */}
      <div className="card">
        <h3>Description</h3>
        <p>{data.Description}</p>
      </div>

      {/* METRICS */}
      <div className="card">
        <h3>Metrics</h3>

        <div className="tabs">
          <button onClick={() => setActiveTab("v4")} className={activeTab === "v4" ? "active" : ""}>
            CVSS v4
          </button>

          <button onClick={() => setActiveTab("v3")} className={activeTab === "v3" ? "active" : ""}>
            CVSS v3.x
          </button>

          <button onClick={() => setActiveTab("v2")} className={activeTab === "v2" ? "active" : ""}>
            CVSS v2
          </button>
        </div>

        <div className="metric-box">

          {/* 🔥 V4 */}
          {activeTab === "v4" && v4?.score && (
            <>
              <div className="score-card">
                <span>CVSS Score</span>
                <strong>{v4.score}</strong>
                <p>{v4.severity}</p>
              </div>
            </>
          )}

          {/* 🔥 V3 */}
          {activeTab === "v3" && v3 && (
            <>
              <div className="score-card">
                <span>CVSS Score</span>
                <strong>{v3.score}</strong>
                <p>{v3.severity}</p>
              </div>
            </>
          )}

          {activeTab === "v2" && (
            <p>No CVSS v2 data available</p>
          )}

        </div>
      </div>

      {/* REFERENCES */}
      <div className="card">
        <h3>References</h3>

        <table className="ref-table">
          <thead>
            <tr>
              <th>URL</th>
              <th>Source</th>
            </tr>
          </thead>

          <tbody>
            {data.References?.map((ref: any, i: number) => (
              <tr key={i}>
                <td>
                  <a href={ref.url} target="_blank" rel="noreferrer">
                    {ref.url}
                  </a>
                </td>
                <td>{ref.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CWE */}
      <div className="card">
        <h3>Weakness Enumeration</h3>

        <ul className="cwe-list">
          {data.CWE?.map((cwe: string, i: number) => (
            <li key={i}>{cwe}</li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default Details;