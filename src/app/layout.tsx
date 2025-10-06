import type { Metadata } from "next";
import '@mantine/core/styles.css';
import "vazirmatn/Vazirmatn-font-face.css"
import "./globals.css";
import { createTheme, MantineProvider } from "@mantine/core";

const theme = createTheme({});

export const metadata: Metadata = {
  title: "سمبا | سامانه مدیریت بودجه و اعتبارات",
  description: "سامانه مدیریت بودجه و اعتبارات",
    // manifest: '../../public/manifest.json'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <MantineProvider theme={theme}>
            {children}
        </MantineProvider>
      </body>
    </html>
  );
}
