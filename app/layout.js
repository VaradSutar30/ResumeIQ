import "./globals.css";

export const metadata = {
  title: "ResumeIQ",
  description: "Resume & CV Builder",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}