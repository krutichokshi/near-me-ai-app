import "./globals.css";

export const metadata = {
  title: "Neighbourhood Explorer",
  description: "See what's around you, on a map and in a list.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
