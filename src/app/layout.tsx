import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Providers from './Providers';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    template: 'مانجا اونلاين | %s',
    default: 'مانجا اون لاين | الصفحة الرئيسية',
  },
  description:
    'مانجا اون لاين هو موقع عربي لمشاهدة المانجا مباشرة، البساطة والسرعة في تنزيل الفصول مترجمة عربي مع امكانية تحميل الفصول مباشرة من الموقع هي أبرز ما يميزنا. هدفنا الاول هو توفير محتوى يليق بالقارئ العربي',
  keywords:
    'manga, manga arab, manga online, read manga, Shingeki no Kyojin, Akatasuki no Yona, one piece, fairy tail, مانجا, مانجا اون لاين, مانجا مترجمة, موقع مانجا, مانجا العرب, هجوم العمالقة, فجر يونا, ون بيس, فيري تيل, مانكا, مانهوا, ساخن, سبويلر, مانها',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-dark-mode antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
