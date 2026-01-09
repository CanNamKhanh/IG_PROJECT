import ChatBox from "@/components/ChatBox";
import NavBar from "@/components/NavBar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="flex">
      <NavBar />
      <div>
        <main>
          <Outlet />
        </main>
        <ChatBox />
      </div>
    </div>
  );
}

export default MainLayout;
