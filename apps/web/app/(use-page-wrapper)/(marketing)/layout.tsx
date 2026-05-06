import "./marketing.css";

import Footer from "~/marketing/components/wrapper/footer";
import NavBar from "~/marketing/components/wrapper/navbar";

export default function MarketingLayout({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="flex flex-1 flex-col pt-16">{children}</main>
      <Footer />
    </div>
  );
}
