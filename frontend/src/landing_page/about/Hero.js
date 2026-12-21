import React from 'react';
function Hero() {
    return ( 
        <div className="container">
            <div className="row p-5 mt-5 mb-5">
                <h1 className="fs-2 text-center">
                    we pioneered the discount broking model in
                    <br/>
                    Now,we are breaking ground with our technology.

                </h1>
            </div>
            <div
              className="row p-5 mt-5 border-top text-muted"
              style={{lineHeight:"1.8", fontsize:"1.2"}}
              >
                <div className="col-6 p-5">
                    <p>
                        we kick-started operation on the 15th of August,2010 with the goal
                        of breaking all barriers that traders and investors face in India in
                        terms of cost, support, and technology.we named the company
                        Zerodha, a combination of Zero and "Rodha", the sanskrit word for 
                        barrier.
                            
                       
                    </p>
                    <p>
                        Today, our disruptive pricing models and in-house technology have
                        made us the biggest stock broker in India.
                    </p>
                    <p>
                        Over 1+ Crore clients place millions of orders every day through our
                        powerful ecosystem of investments platforms, contributiong over 15% of
                        all Indian retail trading volumes.
                    </p>
                </div>
                <div className="col-6 p-5">
                    <p>
                        In addiation, we run a number of popular open online educational and
                        community initiatives to empower retail traders and investors.

                    </p>
                    <p>
                        <a href="" style={{textDecoration:"none"}}>
                            Rainmatter
                        </a>
                        , our fintech fund and incubator, has invested in several fintech
                        startups with the goal of growing the Indian capital markets.
                    </p>
                    <p>
                        And yet,we are always up to something new every day.Catch up on 
                        the latest updates on our blog or see what the media is saying about
                        us.
                    </p>
                </div>

              </div>
        </div>
     );
}

export default Hero;