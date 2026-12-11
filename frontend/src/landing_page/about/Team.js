import React from "react";

function Team() {
    return (
        <div className='container'>
            <div className='row p-5 mt-5 mb-5 border-top'>
                <h1 style={{ fontSize: "40px" }} className="text-center mt-5">
                    People
                </h1>
            </div>
            <div className='row p-5 mt-5 mb-5'>
                <div className='col-6 text-center'>
                    <img src="media/images/nithinkamath.jpg" alt="Nitinkumar" style={{ borderRadius: "100%", width: "40%" }} />
                    <h4 className="mt-5">Nithin Kamath</h4>
                    <h5 className="text-muted mb-5">Founder & CEO</h5>
                </div>
                <div className='col-6 p-5'>
                    <p>Nithin Kamath is the Founder and CEO of Zerodha. He is a pioneer in the Indian stockbroking industry and has been instrumental in shaping the discount broking model in India.</p>
                    <p>He is a member of the board of directors of the National Stock Exchange of India Limited.</p>

                    <p>Playing basketball is his zen.</p>
                    <p>COnnect with him on <a href="https://www.linkedin.com/in/nithinkamath/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>
                </div>

            </div>
        </div>
    );
}

export default Team;