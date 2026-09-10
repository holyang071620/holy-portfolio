import "./globals.css";

export const metadata = {
  title: "Holy Obina | Full Stack Developer",
  description:
    "Portfolio of Holy Obina, a full stack developer focused on software development, solutions architecture, cloud, AI, and human-centered digital solutions.",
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
    title: "Holy Obina | Full Stack Developer",
    description:
      "Secure, scalable digital solutions across web, mobile, UI/UX, cloud, and AI.",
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
