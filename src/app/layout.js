import "./globals.css";

export const metadata = {
  title: "Antinity",
  description: "Eye candy.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
