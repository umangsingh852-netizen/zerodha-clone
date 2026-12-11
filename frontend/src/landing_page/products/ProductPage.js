import React from "react";

import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
    return (
        <>
        <Hero />
        <LeftSection 
            imageURL="media/images/kite.png"
            productName="Kite"
            productDescription="Kite is a powerful trading platform designed for retail investors."

            tryDemo="Try Demo"
            learnMore="Learn More"
            googlePlay=""
            appStore=""
            />
        <RightSection
         imageURL="media/images/console.png"
            productName="Console"
            productDescription="Console is a comprehensive financial solution for modern investors."

            learnMore="Learn More"
            />


        <LeftSection 
            imageURL="media/images/coin.png"
            productName="Coin"
            productDescription="Coin is a comprehensive financial solution for modern investors."

            tryDemo="Try Demo"
            learnMore="Learn More"
            googlePlay=""
            appStore=""
            />

        <RightSection
         imageURL="media/images/kiteconnect.png"
            productName="Kite Connect API"
            productDescription="Kite Connect API is a powerful trading platform designed for retail investors."

            learnMore="Learn More"
            />

        <LeftSection 
            imageURL="media/images/varsity.png"
            productName="Varsity"
            productDescription="Varsity is a comprehensive financial solution for modern investors."

            tryDemo="Try Demo"
            learnMore="Learn More"
            googlePlay=""
            appStore=""
            />

            <p className="text-center mt-5 mb-5">
                Want to know more about out technology stack? Checkout Zerodha.tech Blog.   
            </p>

        <Universe />
        </>
    ); 
}

export default ProductPage;  