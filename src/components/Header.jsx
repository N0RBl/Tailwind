import React from "react";

function Header() {
    return (
        <header className="flex items-center justify-between px-8 py-4 bg-white border-b-[3px] border-black">
            <div className="text-3xl font-bold">LOGO</div>
            <nav className="flex gap-6 text-lg">
                <a href="#" className="">Home</a>
                <a href="#" className="">About</a>
                <a href="#" className="">Contact</a>
                <a href="#" className="">Service</a>
            </nav>
        </header>
    );
}

export default Header;
