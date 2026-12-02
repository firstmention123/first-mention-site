export function Monogram({ fontSize }: { fontSize: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1C1915",
        color: "#F3F0E8",
        fontFamily: "Newsreader",
        fontSize,
        fontWeight: 500,
      }}
    >
      F
    </div>
  );
}
