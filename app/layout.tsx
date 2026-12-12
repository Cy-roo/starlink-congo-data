import "./globals.css";
export const metadata = { title: "Starlink Packages - DRC | Airtel Only", description: "Forfaits Starlink pour lignes Airtel RDC" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="fr"><body style={{ margin: 0, background: '#050816' }}>{children}</body></html>);
}
