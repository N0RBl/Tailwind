import React from "react";

function Footer() {
    return (
        <footer className="mt-10 bg-white text-black py-6 border-t-[3px] border-black">
            <div className="max-w-4xl mx-auto flex justify-between">
                <span>© 2025 Company</span>
                <nav className="flex gap-6">
                    <a href="#" className="hover:underline">Privacy</a>
                    <a href="#" className="hover:underline">Terms</a>
                </nav>
            </div>
        </footer>
    );
}

export default Footer;
