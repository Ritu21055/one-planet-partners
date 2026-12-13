import { Average_Sans, Josefin_Sans } from "next/font/google";
import "./globals.scss";

const averageSans = Average_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-body",
});

const josefinSans = Josefin_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata = {
  title: "One Planet Partners",
  description: "Climate positive private equity",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${averageSans.variable} ${josefinSans.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
