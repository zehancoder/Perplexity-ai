import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useChat } from "../hooks/useChat";
function Dashboard() {
  const user = useSelector((state) => state.auth.user);
  console.log(user);
  const chat = useChat();
  useEffect(() => {
    chat.initializeSocketConnection();
  }, [])
  return <div>Dashboard</div>;
}

export default Dashboard;
