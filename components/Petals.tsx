// Soft falling petals. Values are index-based (no Math.random) so server and client match.
export default function Petals({ count = 14 }: { count?: number }) {
  return (
    <div className="petals" aria-hidden>
      {Array.from({ length: count }, (_, i) => {
        const left = (i * 37) % 100;
        const size = 8 + ((i * 7) % 9);
        const dur = 9 + ((i * 13) % 8);
        const delay = -((i * 1.7) % dur);
        return (
          <span key={i} className="petal"
            style={{ left: `${left}%`, width: size, height: size * 0.8,
              animationDuration: `${dur}s, ${3 + (i % 3)}s`, animationDelay: `${delay}s, ${delay}s` }} />
        );
      })}
    </div>
  );
}
