import React from "react";
import Hero from "./Hero/Hero";
import Activities from "./Activities/Activities";
import FeaturedCampaigns from "./FeaturedCampaigns/FeaturedCampaigns";
import ImpactStats from "./ImpactStats/ImpactStats";
import Team from "./Team/Team";
import Testimonials from "./Testimonials/Testimonials";

function Home() {
    return (
        <div>
            {/* Hero */}
            <Hero />

            {/* Activities */}
            <Activities />

            {/* Featured Campaigns */}
            <FeaturedCampaigns />

            {/* Impact Stats */}
            <ImpactStats />

            {/* Team */}
            <Team />

            {/* Testimonials */}
            <Testimonials />
        </div>
    );
}

export default Home;
