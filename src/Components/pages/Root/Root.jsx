import React from 'react';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';
import Banner from '../Banner/Banner';
import Home from '../home/Home';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet>
                <Banner></Banner>
                <Home></Home>
            </Outlet>
        </div>
    );
};

export default Root;