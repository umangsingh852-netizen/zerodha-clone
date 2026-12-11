import React from "react";

function Universe() {
    return (

        <div className="container">
            <div className="row p-3">
                <h1 className="text-center">The Zerodha Universe</h1>
                <p className="text-center mt-5 mb-5 ">Extend your trading and investment capabilities with our partner platforms</p>

                <div className="col-4 p-3 mt-5">
                    <img src="media/images/smallcaseLogo.png" />
                    <p className="text-small text-muted">Thematic Investment platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="media/images/StreakLogo.png" style={{ width: "30%" }} />
                    <p className="text-small text-muted">Algo and Stray platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="media/images/sensibullLogo.svg " />
                    <p className="text-small text-muted">Options trading platform</p>
                </div>

                <div className="col-4 p-3 mt-5">
                    <img src="media/images/zerodhaFundhouse.png" style={{ width: "40%" }} />
                    <p className="text-small text-muted">Asset management</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="media/images/goldenPiLogo.png" style={{ width: "40%" }} />
                    <p className="text-small text-muted">Bonds trading platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="media/images/dittoLogo.png" style={{ width: "27%" }} />
                    <p className="text-small text-muted">Insurance</p>
                </div>

                
                    <button className='p-2 btn btn-primary fs-5' style={{ width: "20%", margin: "0 auto" }}>Signup Now</button>
                
            </div>
        </div>

    );
}

export default Universe;