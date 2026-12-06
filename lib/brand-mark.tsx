// "JM." logo mark rendered by next/og for the favicon and Apple touch icon.
export function BrandMark({ size, rounded }: { size: number; rounded: boolean }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#000000",
        borderRadius: rounded ? size * 0.22 : 0,
        color: "#ffffff",
        fontSize: size * 0.5,
        fontWeight: 700,
        letterSpacing: -size * 0.03,
      }}
    >
      JM<span style={{ color: "#10b981" }}>.</span>
    </div>
  );
}
