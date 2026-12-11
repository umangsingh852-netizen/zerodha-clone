import React from 'react'

function Hero() {
  return (
    <div className='container'>
      <div className='row p-5 mt-5 mb-5'>
        <h1 className="text-center" mb-5 mt-5>
          Pricing
        </h1>
        <p className="text-center" mt-5 >Free equity investments with no hidden charges</p>
      </div>


      <div className='row p-5 mt-5 mb-5 border-top'>
        <div className='col-4 p-5'>
          <img src="media/images/pricingEquity.svg" alt="Zerodha Logo"  style={{width: "70%" }}/>
          <h1 className="text-center">Free Equity delivery</h1>
          <p className="text-center">Enjoy free equity delivery (NSE, BSE) with no hidden charges.</p>
        </div>
        <div className='col-4 p-5'>
          <img src="media/images/intradayTrades.svg" alt="Zerodha Logo"  style={{width: "70%" }}/>
          <h1 className="text-center">Intraday and F&O trades</h1>
          <p className="text-center">Enjoy free futures and options trading with no hidden charges.</p>
        </div>
        <div className='col-4 p-5'>
          <img src="media/images/pricingEquity.svg" alt="Zerodha Logo"  style={{width: "70%" }}/>
          <h1 className="text-center">Free Direct MF</h1>
          <p className="text-center">Enjoy free direct mutual funds with no hidden charges.</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;