import { useEffect, useState } from "react";
import API from "../api/apiClient";
import { useNavigate } from "react-router-dom";
import ResultCard from "../components/search/ResultCard";
import "../styles/search.css";

const PAGE_SIZE = 10;

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1); // ✅ NEW

  const [loading, setLoading] = useState(false);
  const [severityFilter, setSeverityFilter] = useState("ALL");

  const [sortField, setSortField] = useState("published");
  const [sortOrder, setSortOrder] = useState("desc");

  const [history, setHistory] = useState<string[]>([]);

  const navigate = useNavigate();

  /* ================= LOAD HISTORY ================= */
  useEffect(() => {
    const saved = localStorage.getItem("search_history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  /* ================= SAVE HISTORY ================= */
  const saveHistory = (q: string) => {
    let updated = [q, ...history.filter((h) => h !== q)].slice(0, 5);
    setHistory(updated);
    localStorage.setItem("search_history", JSON.stringify(updated));
  };

  /* ================= FETCH ================= */
  const fetchData = async (pageNumber = 1) => {
    if (!query.trim()) return;

    try {
      setLoading(true);

      const res = await API.post("/assessment/search/", {
        query,
        page: pageNumber,
        page_size: PAGE_SIZE, // 🔥 IMPORTANT
      });

      const mapped = (res.data.results || []).map((item: any) => ({
        cve_id: item["CVE ID"],
        description: item["Description"],
        severity: item["Severity"],
        cvss_score:
          item["CVSS Score"] === "N/A"
            ? undefined
            : Number(item["CVSS Score"]),
        published_date: item["Published Date"],
        last_modified: item["Last Modified"],
      }));

      setResults(mapped);
      setCount(res.data.count || 0);
      setPage(pageNumber); // ✅ UPDATE PAGE

      saveHistory(query);

    } finally {
      setLoading(false);
    }
  };

  /* ================= FILTER ================= */
  let filtered =
    severityFilter === "ALL"
      ? results
      : results.filter(
          (r) =>
            r.severity?.toUpperCase() === severityFilter
        );

  /* ================= SORT ================= */
  filtered = filtered.sort((a, b) => {
    const getDate = (item: any) =>
      new Date(
        sortField === "published"
          ? item.published_date
          : item.last_modified
      ).getTime();

    return sortOrder === "desc"
      ? getDate(b) - getDate(a)
      : getDate(a) - getDate(b);
  });

  /* ================= PAGINATION ================= */
  const totalPages = Math.ceil(count / PAGE_SIZE);

  return (
    <div className="search-container">
      <h1>Search Vulnerabilities</h1>

      {/* 🔥 STICKY BAR */}
      <div className="sticky-search">

        {/* SEARCH */}
        <div className="search-box">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vulnerabilities..."
            onKeyDown={(e) => e.key === "Enter" && fetchData(1)}
          />
          <button onClick={() => fetchData(1)}>
            <img src="/assets/search.png" className="nav-icon2" />
          </button>
        </div>

        {/* FILTER */}
        <div className="filter-bar">
          {["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW"].map((s) => (
            <button
              key={s}
              className={`filter-chip ${
                severityFilter === s ? "active" : ""
              }`}
              onClick={() => setSeverityFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>

        {/* SORT */}
        <div className="sort-bar">
          <select
            value={sortField}
            onChange={(e) => setSortField(e.target.value)}
          >
            <option value="published">Published Date</option>
            <option value="modified">Last Modified</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="desc">Newest → Oldest</option>
            <option value="asc">Oldest → Newest</option>
          </select>
        </div>

      </div>

      {/* COUNT */}
      <p className="count-text">
        Showing {(page - 1) * PAGE_SIZE + 1} -{" "}
        {Math.min(page * PAGE_SIZE, count)} of {count}
      </p>

      {/* LOADING */}
      {loading && <div className="loader"></div>}

      {/* RESULTS */}
      <div className="results">
        {filtered.map((item) => (
          <ResultCard
            key={item.cve_id}
            item={item}
            query={query}
            onClick={() => navigate(`/details/${item.cve_id}`)}
          />
        ))}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="pagination">

          <button
            disabled={page === 1}
            onClick={() => fetchData(page - 1)}
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .slice(Math.max(0, page - 3), page + 3) // 🔥 smart range
            .map((p) => (
              <button
                key={p}
                className={page === p ? "active-page" : ""}
                onClick={() => fetchData(p)}
              >
                {p}
              </button>
            ))}

          <button
            disabled={page === totalPages}
            onClick={() => fetchData(page + 1)}
          >
            Next
          </button>

        </div>
      )}

    </div>
  );
};

export default Search;