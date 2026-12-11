import React from "react";

function RightSection({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore,
}) {
    return (

        <div className="container">
            <div className="row p-3">

                <div className="col-6 p-5">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div className="mb-5">
                        <a href={learnMore}>Learn More</a>
                    </div>
                </div>
                <div className="col-6 p-5">
                    <img src={imageURL} />
                </div>
            </div>
        </div>

    );
}

export default RightSection;