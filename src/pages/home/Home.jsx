import React from "react";
import "./home.css";
import FeaturedInfo from "../../components/featuredinfo/Featuredinfo";
import Charts from "../../components/charts/Charts";
import { userData } from "../../dummyData";


function Home() {
    return(
        <div className="home">
            <FeaturedInfo />
            <Charts data={userData} title="User Analytics" grid />
        </div>
    );
}

export default Home;
