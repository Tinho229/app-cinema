import type { Metadata, Viewport } from "next";
import { body, display } from "@/lib/fonts";
import ReservationButton from "@/components/ReservationButton";

import "./globals.css";
import "./typography.css";

export const metadata: Metadata = {
  title: "FÈMI — Avant-première, 22 décembre 2026, Cotonou",
  description: "Sènan, une femme profondément amoureuse d’Ola, voit sa vie basculer lorsque son mari devient violent et la dépouille de ses biens avant de la chasser, elle et ses enfants, de leur foyer. Confrontée à la précarité, elle lutte pour survivre. Témoin de la souffrance de sa mère, Fèmi, 11 ans, décide de retrouver son père pour réclamer justice et récupérer ce qui leur a été injustement pris. Une histoire de courage, de résilience et de reconquête.",
  icons: {
    icon: '/images/footer/main.jpg',
    apple: '/images/footer/main.jpg',
    
  },
  openGraph : {
    title : "FÈMI — Avant-première, 22 décembre 2026, Cotonou",
    description: "Sènan, une femme profondément amoureuse d’Ola, voit sa vie basculer lorsque son mari devient violent et la dépouille de ses biens avant de la chasser, elle et ses enfants, de leur foyer. Confrontée à la précarité, elle lutte pour survivre. Témoin de la souffrance de sa mère, Fèmi, 11 ans, décide de retrouver son père pour réclamer justice et récupérer ce qui leur a été injustement pris. Une histoire de courage, de résilience et de reconquête.",
    images : [
      { url : 'images/footer/main.jpg', width : 100 , height : 100 , alt : `Affiche d'information sur la reservation`}
    ]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body className={`${display.variable} ${body.variable} ${body.className}`}>
        {children}
        <ReservationButton />
      </body>
    </html>
  );
}
