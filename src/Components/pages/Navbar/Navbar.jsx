import React from 'react';
import { IoLocationSharp } from "react-icons/io5";
const Navbar = () => {
    return (
        <div>

            <div className='flex items-center'>
                <IoLocationSharp color='green' size={20}></IoLocationSharp><p>Ishwargnaj,Mymensingh</p>
            </div>
        </div>
    );
};

export default Navbar;