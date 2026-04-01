import "./../../styles/search.css";

interface Props {
  suggestions: any[];
  onSelect: (item: any) => void;
}

const AutoSuggest: React.FC<Props> = ({ suggestions, onSelect }) => {
  if (!suggestions.length) return null;

  return (
    <div className="autosuggest-box">
      {suggestions.map((item, index) => (
        <div
          key={index}
          className="autosuggest-item"
          onClick={() => onSelect(item)}
        >
          🔍 {item.cve_id || item}
        </div>
      ))}
    </div>
  );
};

export default AutoSuggest;