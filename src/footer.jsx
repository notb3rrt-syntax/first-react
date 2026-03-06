

function footer() {

    return (
        <>
            <section className="relative bg-[url('https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/690635cc9a65d490ada66152_Man%20in%20Tall%20Grass.avif')] bg-cover bg-center h-screen w-full">

                <div className="absolute inset-0 bg-black/50"></div>

                <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">

                    <h1 className="text-3xl md:text-5xl font-bold">
                        Explore the Collection
                    </h1>

                    <p className="mt-4 text-lg md:text-xl max-w-xl">
                        Explore modern pieces designed to move
                        effortlessly through every season.
                    </p>

                    <a
                        href="#"
                        className="group relative px-8 py-3 border-2 mt-6 text-gray-300 font-semibold overflow-hidden inline-block"
                    >
                        <span className="block h-6 overflow-hidden relative">

                            <span className="block transition-transform duration-500 group-hover:-translate-y-full">
                                Shop Now
                            </span>

                            <span className="block absolute top-full left-0 w-full transition-transform duration-500 group-hover:-translate-y-full">
                                Shop Now
                            </span>

                        </span>
                    </a>

                </div>
            </section>


            <footer className="w-full bg-gradient-to-t from-gray-900 to-gray-800 text-gray-300 py-16 relative">

                <div className="max-w-7xl mx-auto px-6 grid gap-12 md:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div className="flex flex-col gap-4">
                        <img
                            src="https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/69038f421a6e1efaa75566ac_Verin%20Dark%20Logo.svg"
                            className="h-10"
                        />

                        <p className="text-gray-400 text-sm leading-relaxed">
                            Dressed in time, not trends. Crafted with intention and quiet strength.
                            A collection built for timeless elegance.
                        </p>
                    </div>


                    {/* Links */}
                    <div className="flex flex-col gap-2">
                        <h2 className="font-semibold uppercase tracking-wider">Explore</h2>

                        <a href="#" className="hover:text-white transition">About</a>
                        <a href="#" className="hover:text-white transition">Collections</a>
                        <a href="#" className="hover:text-white transition">News</a>
                        <a href="#" className="hover:text-white transition">Contact</a>
                    </div>


                    {/* Contact */}
                    <div className="flex flex-col gap-2">
                        <h2 className="font-semibold uppercase tracking-wider">Contact</h2>

                        <p className="text-gray-400 text-sm">hello@verin.com</p>
                        <p className="text-gray-400 text-sm">+1 234 567 890</p>
                        <p className="text-gray-400 text-sm">
                            Tagum City, Purok 3 La Filipina
                        </p>
                    </div>


                    {/* Social + Search */}
                    <div className="flex flex-col gap-6">

                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full px-4 py-2 rounded-md bg-gray-800 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                            <svg
                                className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z" />
                            </svg>
                        </div>


                        <div>
                            <h2 className="font-semibold uppercase tracking-wider mb-3">
                                Follow Us
                            </h2>

                            <div className="flex gap-4 text-gray-400">

                                {/* Instagram */}
                                <a href="#" className="hover:text-white transition">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm4.25 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm4.75-2.25a.75.75 0 1 1-.75.75.75.75 0 0 1 .75-.75Z" />
                                    </svg>
                                </a>

                                {/* Facebook */}
                                <a href="#" className="hover:text-white transition">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                        <path d="M13 22v-8h3l1-4h-4V7c0-1.1.3-2 2-2h2V1.5C16.6 1.2 15.3 1 14 1c-3 0-5 1.8-5 5v3H6v4h3v8h4z" />
                                    </svg>
                                </a>

                                {/* Twitter / X */}
                                <a href="#" className="hover:text-white transition">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                        <path d="M3 3h4.6l5.3 7.5L18.3 3H21l-7 9.5L21 21h-4.6l-5.7-8L5.7 21H3l7.4-10L3 3z" />
                                    </svg>
                                </a>

                                {/* Pinterest */}
                                <a href="#" className="hover:text-white transition">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                        <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 .1-2.9l1.1-4.6s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.6-.3 1 .5 1.9 1.6 1.9 1.9 0 3.4-2 3.4-4.9 0-2.6-1.9-4.4-4.6-4.4-3.1 0-4.9 2.3-4.9 4.7 0 .9.3 1.8.8 2.3.1.1.1.2.1.4l-.3 1.3c0 .2-.2.3-.4.2-1.4-.7-2.2-2.8-2.2-4.5 0-3.7 2.7-7.1 7.8-7.1 4.1 0 7.3 2.9 7.3 6.7 0 4-2.5 7.2-6 7.2-1.2 0-2.3-.6-2.7-1.3l-.7 2.7c-.3 1-.9 2.2-1.3 2.9.9.3 1.9.4 2.9.4A10 10 0 1 0 12 2z" />
                                    </svg>
                                </a>

                            </div>
                        </div>

                    </div>

                </div>


                {/* Bottom */}
                <div className="mt-16 text-center text-gray-500 text-sm relative">

                    &copy; {new Date().getFullYear()} Verin. All Rights Reserved.

                    <img
                        className="absolute opacity-90 w-96 left-1/2 -translate-x-1/2 top-10 pointer-events-none"
                        src="https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/69022ae57386a56bcd42971f_dde3631909f9e732dbf431862c89002a_Verin%20Light.svg"
                    />

                </div>

            </footer>


        </>
    )
}
export default footer