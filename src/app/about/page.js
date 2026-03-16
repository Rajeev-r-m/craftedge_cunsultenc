import React from 'react';
import Hero from '../components/about/hero/hero';
import Contact from '../components/about/contact/contact';
import Problem from '../components/about/problem/problem';
import Story from '../components/about/story/story';
import Team from '../components/about/team/team';
import Testimonial from '../components/about/testimonial/testimonial';
import JoinUs from '../components/about/joinUs/joinUs';
// import Footer from '../components/footer/footer'
// The metadata export is removed to allow embedding this component in page.js without Next.js errors.

export default function AboutUs() {
    return (
        <>
            <Hero />
            <Problem />
            <Story />
            <Team />
            <Testimonial />
            <JoinUs />
            <Contact />
            {/* <Footer/> */}
        </>
    );
}