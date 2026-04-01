import React from "react";

interface CVE {
  cve_id: string;
  description: string;
  severity?: string;
  cvss_score?: number;
  published_date?: string;
}

interface Props {
  item: CVE;
  onClick: () => void;
  query?: string;
}

/* ================= MULTI KEYWORD HIGHLIGHT ================= */
const highlightText = (text: string, query?: string) => {
  if (!query) return text;

  // split multiple words
  const words = query
    .split(" ")
    .filter(Boolean)
    .map((w) =>
      w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") // escape regex
    );

  if (words.length === 0) return text;

  const regex = new RegExp(`(${words.join("|")})`, "gi");

  return text.split(regex).map((part, i) =>
    words.some((w) => part.toLowerCase() === w.toLowerCase()) ? (
      <mark key={i}>{part}</mark>
    ) : (
      part
    )
  );
};

/* ================= SEVERITY CLASS ================= */
const getSeverityClass = (severity?: string) => {
  switch (severity?.toLowerCase()) {
    case "critical":
      return "severity-critical";
    case "high":
      return "severity-high";
    case "medium":
      return "severity-medium";
    case "low":
      return "severity-low";
    default:
      return "severity-unknown";
  }
};

/* ================= CVSS CLASS ================= */
const getCvssClass = (score?: number) => {
  if (!score) return "cvss-unknown";
  if (score >= 9) return "cvss-critical";
  if (score >= 7) return "cvss-high";
  if (score >= 4) return "cvss-medium";
  return "cvss-low";
};

/* ================= COMPONENT ================= */
const ResultCard: React.FC<Props> = ({
  item,
  onClick,
  query,
}) => {
  return (
    <div className="result-card" onClick={onClick}>

      {/* HEADER */}
      <div className="card-header">
        <h3 className="cve-id">
          {highlightText(item.cve_id, query)}
        </h3>

        <span className={`severity ${getSeverityClass(item.severity)}`}>
          {item.severity || "N/A"}
        </span>
      </div>

      {/* DESCRIPTION */}
      <p className="description">
        {highlightText(item.description, query)}
      </p>

      {/* FOOTER */}
      <div className="card-footer">

        <span className={`cvss ${getCvssClass(item.cvss_score)}`}>
          CVSS: {item.cvss_score ?? "N/A"}
        </span>

        <span className="date">
          Published Date: 
          {item.published_date
          ? new Date(item.published_date).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "N/A"}
        </span>

      </div>

    </div>
  );
};

export default ResultCard;

