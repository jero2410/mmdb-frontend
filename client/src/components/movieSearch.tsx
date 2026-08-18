export function MovieSearch({ query, setQuery }: { query: string }) {
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Search movies by title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
    </div>
  );
}
