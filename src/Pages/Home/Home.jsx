import React from "react";
import Banner from "../../Components/Banner/Banner";
import MealsByCategory from "../MealsByCategory/MealsByCategory";
import SocialMedia from "../../Components/SocialMedia/SocialMedia";
import Membership from "../../Components/Membership/Membership";

const Home = () => {
  return (
    <div >
      <Banner></Banner>
      <MealsByCategory></MealsByCategory>
      <SocialMedia></SocialMedia>
      <Membership></Membership>
    </div>
  );
};

export default Home;
