import "./globals.css";

export const metadata = {
  title: "Food Delivery Menu",
  description: "Display menu items with map() in Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}