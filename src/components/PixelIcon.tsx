const shapes = {
  folder: "M1 2h6v1h1v1h7v1h1v8h-1v1H1v-1H0V3h1zm1 2v3h12V6H7V5H6V4z",
  trophy:
    "M3 1h10v1h3v5h-1v1h-1v1h-3v1H9v2h2v1h1v2H4v-2h1v-1h2v-2H5V9H2V8H1V7H0V2h3zm10 3v3h1V4zM2 4v3h1V4z",
  face: "M4 0h8v1h2v1h1v2h1v8h-1v2h-1v1h-2v1H4v-1H2v-1H1v-2H0V4h1V2h1V1h2zM5 4v3h2V4zm4 0v3h2V4zM3 9v2h2v1h1v1h4v-1h1v-1h2V9h-2v1h-1v1H6v-1H5V9z",
  terminal: "M1 1h14v1h1v12h-1v1H1v-1H0V2h1zm2 3v2h2v1h1v1H5v1H3v2h2v-1h2V9h1V6H7V5H5V4zm6 6v2h4v-2z",
  mail: "M1 2h14v1h1v10h-1v1H1v-1H0V3h1zm1 2v2h2v1h2v1h1v1h2V8h1V7h2V6h2V4h-2v1h-2v1H9v1H7V6H6V5H4V4z",
};

export function PixelIcon({ name }: { name: keyof typeof shapes }) {
  return (
    <svg aria-hidden="true" className="pixel-icon" viewBox="0 0 16 16" fill="currentColor">
      <path d={shapes[name]} fillRule="evenodd" />
    </svg>
  );
}
