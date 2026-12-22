import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterPlumPhone />
    </div>
  );
}
