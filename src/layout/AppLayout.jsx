import { Outlet } from "react-router-dom";
import "../App.css";
import Header from "@/components/Header";

function AppLayout() {
  return (
    <div>
      <div className="grid-background" />
      <main className="min-h-screen container mx-auto">
        <Header />
        <Outlet />
      </main>
      <footer className="p-10 text-center bg-gray-800 mt-10">
        Made with 😍 by Marviecodes.
      </footer>
    </div>
  );
}

export default AppLayout;
