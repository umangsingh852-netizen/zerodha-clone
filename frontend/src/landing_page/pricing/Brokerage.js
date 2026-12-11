import React from "react";

function Brokerage() {
    return (
        <div classsName="container">
            <div className="row p-3 mt-5 text-center border-top">
                <div className="col-8 p-5">
                    <a href="#" style={{textDecoration: "none"}}><h3 >Brokerage Calculator</h3></a>
                    <ul style={{textAlign: "left" }}>
                        <li>Free equity delivery (NSE, BSE)</li>
                        <li>Intraday and F&O trades</li>
                        <li>Free Direct MF</li>
                    </ul>
                </div>
                <div className="col-4 p-5">
                    <a href="#" style={{textDecoration: "none"}}><h3>List of Charges</h3></a>
                </div>
            </div>
        </div>
    );
}

export default Brokerage;