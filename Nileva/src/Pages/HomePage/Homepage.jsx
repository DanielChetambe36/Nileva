import Hero from "../../Components/Component/Hero/Hero.jsx";
import Grid from "../../Components/Grids/Grid.jsx";
import CatGrid from "../../Components/Grids/CatGrid.jsx";
import DealsGrid from "../../Components/Grids/DealsGrid.jsx";
import TrendingGrid from "../../Components/Grids/TrendingGrid.jsx";
import BrandsGrid from "../../Components/Grids/BrandsGrid.jsx";
import RecommendationGrid from "../../Components/Grids/RecommendationGrid.jsx";
import FeaturedGrid from "../../Components/Grids/FeaturedGrid.jsx";
import RetailServiceGrid from "../../Components/Grids/RetailServiceGrid.jsx";
import ReviewsGrid from "../../Components/Grids/ReviewsGrid.jsx";
import BlogGrid from "../../Components/Grids/BlogGrid.jsx";
import Footer from "../Others/Footer.jsx";
import { Routes, Route } from "react-router-dom";
function Homepage(){
    return(
        <>
           <Hero></Hero>
           <Grid></Grid>
           <CatGrid></CatGrid>
           <DealsGrid></DealsGrid>
           <TrendingGrid></TrendingGrid>
           <BrandsGrid></BrandsGrid>
           <RecommendationGrid></RecommendationGrid>
           <FeaturedGrid></FeaturedGrid>
           <RetailServiceGrid></RetailServiceGrid>
           <ReviewsGrid></ReviewsGrid>
           <BlogGrid></BlogGrid>
           <Footer></Footer>
        </>
    );
}

export default Homepage