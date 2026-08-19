export const Header = () => {
  console.log('e')
  return (
    <>
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <div
          className="conuter"
          style={{
            color: "rebeccapurple",
            fontSize: "32px",
            fontWeight: 700,
            margin: "5px",
          }}
        >
          JERO'S MMDB
        </div>
        <div
          className=""
          style={{
            color: "rebeccapurple",
            fontSize: "32px",
            fontWeight: 700,
            margin: "5px",
          }}
        >
          added to watch list counter
        </div>
      </div>
    </>
  );
};
