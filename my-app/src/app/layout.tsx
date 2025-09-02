import localFont from "next/font/local";
import "./globals.css";

const SuisseIntlRegular = localFont({
  src: [
    {
      path: "/suisse-intl-regular.ttf",
      weight: "400",
      style: "normal"
    }
  ]
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={SuisseIntlRegular.className}>
        {children}
      </body>
    </html>
  );
}
