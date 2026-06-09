import React from "react";
import Sidebar from "./Sidebar";
import Feed from "./Feed";
import Suggestion from "./Suggestion";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <Feed />
      <Suggestion />
    </div>
  );
}

export default App;
