import React from "react";

function Hero() {
    return (
        <div className='container'>
            <div className='row p-5 mt-5 mb-5'>
                <h1 style={{ fontSize: "29px" }} className="text-center">
                    We pioneered discount broking in India<br /> Now we are breaking ground with our technology.
                </h1>
            </div>


            <div className='row p-5 mt-5 mb-5 border-top'>
                <div className='col-6'>
                    <p>We kickstarted the discount broking industry in India and have been at the forefront of innovation ever since.</p>
                    <p>Today, our technology-driven approach continues to set new standards in the industry. Over 1 million customers trust us with their investments.</p>
                    <p>We are a profitable, bootstrapped company with no external funding. Our focus is on building the best products for our customers.</p>
                </div>
                <div className='col-6'>
                    <p>Our team of experts is dedicated to providing the best financial services to our customers.</p>

                    <p>
                        <a style={{ textDecoration: "none" }} href="https://www.rainmatter.com/" target="_blank" rel="noopener noreferrer">
                            Rainmatter
                        </a>, our fintech partner, has invested in us to support our technological advancements.</p>

                    <p>
                        <strong>Our Mission:</strong> To empower investors with cutting-edge technology and unparalleled service.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Hero;