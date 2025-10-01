import React from "react";

function Reviews() {
    return (
        <section className="max-w-4xl mx-auto mt-10 border-2 border-black bg-white p-6">
            <h2 className="text-2xl font-bold mb-4">Отзывы</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="p-4 border-2 border-black">
                        <p>Очень понравился сервис {i}!</p>
                        <span className="block mt-2 font-bold">User {i}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Reviews;
