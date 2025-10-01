import React from "react";

function Cards() {
    return (
        <section className="max-w-4xl mx-auto mt-10 border-2 border-black bg-white p-6">
            <h2 className="text-2xl font-bold mb-4">Карточки</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="p-4 border-2 border-black">
                        <div className="h-32 border-2 border-black flex items-center justify-center mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-image-fill" viewBox="0 0 16 16">
                                <path d="M.002 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2zm1 9v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062zm5-6.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0" />
                            </svg>
                        </div>
                        <h3 className="font-bold">Заголовок {i}</h3>
                        <p>Описание карточки {i}...</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Cards;
