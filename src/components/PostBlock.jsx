import React from "react";
import { User } from "lucide-react";

function PostBlock() {
    return (
        <section className="max-w-4xl mx-auto mt-10 border-2 border-black bg-white p-6">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 border-2 border-black flex items-center justify-center">
                        <User className="w-6 h-6" />
                    </div>
                    <span className="font-bold">icon</span>
                </div>
                <div className="px-4 py-2 border-2 border-black">full name</div>
            </div>

            <div className="border-2 border-black p-3 mb-4">
                <p>Здесь будет текст поста...</p>
            </div>

            <div className="flex gap-4">
                <a href="#" className="px-6 py-2 border-2 border-black">A</a>
                <a href="#" className="px-6 py-2 border-2 border-black">A</a>
                <a href="#" className="px-6 py-2 border-2 border-black">A</a>
                <a href="#" className="px-6 py-2 border-2 border-black">A</a>
            </div>
        </section>
    );
}

export default PostBlock;
