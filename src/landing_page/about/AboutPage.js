import React from 'react';
import Hero from './Hero';
import Awards from './Team';


import OpenAccount from '../OpenAccount';
import Navbar from '../Navbar';
import Footer from '../Footer';

function AboutPage() {
    return ( 
        <>
            <Navbar/>
            <Hero/>
            <Team/>
            <OpenAccount/>
            <Footer/>
            
              
        </>
     );
}

export default AboutPage;