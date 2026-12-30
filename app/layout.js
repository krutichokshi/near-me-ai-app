import { ChoicesProvider } from "./Choices";
import "./globals.css";

export const metadata = {
  title: "Neighbourhood Explorer",
  description: "See if life works from an address: how far jobs, childcare and more would be.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ChoicesProvider>{children}</ChoicesProvider>
      </body>
    </html>
  );
}
