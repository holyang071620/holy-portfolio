import "./globals.css";

export const metadata = {
  title: "Holy Obina | Aspiring Solutions Architect",
  description:
    "Portfolio of Holy Obina, an aspiring solutions architect focused on secure systems, UI/UX design, and software implementation.",
  keywords: [
    "Holy Obina",
    "Solutions Architect",
    "Portfolio",
    "UI/UX",
    "Track Me Safe",
    "Software Architecture",
  ],
  authors: [{ name: "Holy Obina" }],
  openGraph: {
    title: "Holy Obina | Aspiring Solutions Architect",
    description:
      "Secure, scalable digital systems merging software architecture, UI/UX design, and modern development.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 font-sans text-white antialiased selection:bg-indigo-500 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
