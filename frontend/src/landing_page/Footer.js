import React from "react";

function Footer() {
    return (
        <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
        <div className="container border-top mt-5">
            <div className="row">
                <div className="col">
                    <img src='media/images/logo.svg' style={{ width: '50%' }} alt="Logo" />
                    <p>© 2024 Zerodha Broking Ltd. All rights reserved.</p>
                </div>
                <div className="col muted-text mb-5">
                    <p>Company</p>
                    <a href="#">About</a><br />
                    <a href="#">Product</a><br />
                    <a href="#">Pricing</a><br />
                    <a href="#">Product</a><br />
                    <a href="#">Pricing</a><br />
                    <a href="#">Refferals Programme</a><br />
                    <a href="#">Careers</a><br />
                    <a href="#">Zerodha.tech</a><br />
                    <a href="#">Press & Media</a><br />
                    <a href="#">Zerodha cares (CSR)</a><br />
                </div>
                <div className="col">
                    <p>Support</p>
                    <a href="#">Contact Us</a><br />
                    <a href="#">Help Center</a><br />
                    <a href="#">Community</a><br />
                    <a href="#">Feedback</a><br />
                    <a href="#">Status</a><br />
                </div>
                <div className="col">
                    <p>Account</p>
                    <a href="#">Open an account</a><br />
                    <a href="#">Fund Transfer</a><br />
                    <a href="#">60 Days Security</a><br />
                </div>
            </div>
            <div className="mt-5 fs-6 text-muted">
            <p>Zerodha Banking limited is a non-banking financial company registered with the Reserve Bank of India (RBI) and is not a bank. Zerodha Banking limited does not provide any banking services and does not hold any deposits. Zerodha Banking limited is not a member of the Deposit Insurance and Credit Guarantee Corporation (DICGC) and the deposits made with Zerodha Banking limited are not insured by DICGC.</p>
            <p>Products and services offered by Zerodha Banking limited are subject to terms and conditions. Please read the terms and conditions carefully before using the products and services.</p>
            <p>Investment in securities market is subject to market risks. Please read the risk factors and other documents carefully before investing.</p> 
            </div>
        </div>  
        </footer>
    ); 
}

export default Footer;