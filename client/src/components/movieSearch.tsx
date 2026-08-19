import { useSearchParams } from "react-router";

export function MovieSearch() {
  const [params, setParams] = useSearchParams();
  const Search = params.get("Search") ?? "";

  return (
      <div>
        <input
          type="text"
          placeholder="Search movies by title"
          value={Search}
          onChange={(e) =>
            setParams(e.target.value ? { Search: e.target.value } : {})
          }
        />
      </div>
  );
}
