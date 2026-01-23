import ChatBox from "@/components/ChatBox";
import NavBar from "@/components/NavBar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="flex w-full">
      <NavBar />
      <div className="flex-1">
        <main className="flex justify-center">
          <Outlet />
        </main>
        <ChatBox />
      </div>
    </div>
  );
}

export default MainLayout;
