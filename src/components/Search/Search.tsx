import type React from "react";
import type { SearchProps } from "../../types/creator";

export default function Search({
  children,
  query,
  setQuery
}: SearchProps) {
  return (
    <div className="search-container">
      
      <div className="search-box">
        <span className="search-icon" aria-hidden="true">🔍</span>
      
            <input
              className="search"
              type="text"
              placeholder="Search Creator..."
              value={query}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setQuery(e.target.value)}
              />
              </div>
        {children}
    </div>
  );
}