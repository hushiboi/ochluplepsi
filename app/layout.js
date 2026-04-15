import './globals.css';

export const metadata = {
  title: 'O chlup lepší',
  description: 'Spolek pro záchranu koček, kočičí útulek a dočaskování.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs">
      <body>{children}</body>
    </html>
  );
}
