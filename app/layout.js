export const metadata = {
  title: "Jaydenz Water",
  description: "Water delivery to your home and office in Brunei"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
