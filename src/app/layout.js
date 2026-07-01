export const metadata = {
  title: 'Blog Platform',
  description: 'A blog platform with CMS powered by Next.js and Supabase',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
