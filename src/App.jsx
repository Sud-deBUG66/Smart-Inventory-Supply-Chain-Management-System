import React from "react";
import Topbar from "./components/topbar/Topbar";
import Sidebar from "./components/sidebar/Sidebar";
import "./app.css";

function App(){
    return (
    <div>
        <Topbar />
        <div className="container">
            <Sidebar />
            <div className="others">others page</div>
        </div>
    </div>
    );
}

export default App;