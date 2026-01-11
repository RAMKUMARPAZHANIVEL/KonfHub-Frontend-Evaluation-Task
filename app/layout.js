import './globals.css';
import Header from "@/components/Header";
import Logo from "../public/assets/logo.png";

export default async function RootLayout({ children }) {

  return (
    <html lang="en">
      <body>
        <Header logo={Logo} />
        {children}
      </body>
    </html>
  );
}
