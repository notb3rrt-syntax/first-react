

function footer() {

    return (
        <>
            <section className="relative bg-[url('https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/690635cc9a65d490ada66152_Man%20in%20Tall%20Grass.avif')] bg-cover bg-center h-screen w-full mt-190">
                <div className="absolute inset-0 bg-black/50"></div> {/* overlay */}
                <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 ">
                    <h1 className="text-5xl font-bold mt-10">Explore the Collection</h1>
                    <p className="mt-4 text-xl">
                        Explore modern pieces designed to move <br /> effortlessly through every season.
                    </p>
                    <a href="" className="group relative px-8 py-3  border-2 mt-5
                         text-gray-300 font-semibold overflow-hidden inline-block">

                        <span className="block h-6 overflow-hidden relative">

                            <span className="block transition-transform duration-500 ease-in-out 
                         group-hover:-translate-y-full">
                                Shop Now
                            </span>

                            <span className="block absolute top-full left-0 w-full 
                         transition-transform duration-500 ease-in-out 
                         group-hover:-translate-y-full">
                                Shop Now
                            </span>

                        </span>
                    </a>
                </div>
            </section>


            <footer className="w-full h-180 bg-gradient-to-t from-gray-900 to-gray-800 text-gray-300 py-16  ">
                <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between gap-12">

                    {/* Brand Section */}
                    <div className="flex flex-col gap-3 md:max-w-xs">
                        <img
                            src="https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/69038f421a6e1efaa75566ac_Verin%20Dark%20Logo.svg"
                            alt="Verin Logo"
                            className="h-12"
                        />
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Dressed in time, not trends. Crafted with intention and quiet strength.
                            A collection built for timeless elegance.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col gap-2">
                        <h2 className="font-semibold text-gray-300 uppercase tracking-wider mb-2">Explore</h2>
                        <a href="#" className="hover:text-white transition duration-300">About</a>
                        <a href="#" className="hover:text-white transition duration-300">Collections</a>
                        <a href="#" className="hover:text-white transition duration-300">News</a>
                        <a href="#" className="hover:text-white transition duration-300">Contact</a>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col gap-2">
                        <h2 className="font-semibold text-gray-300 uppercase tracking-wider mb-2">Contact</h2>
                        <p className="text-gray-400 text-sm">hello@verin.com</p>
                        <p className="text-gray-400 text-sm">+1 234 567 890</p>
                        <p className="text-gray-400 text-sm">Tagum City,Purok 3 La filipina</p>
                    </div>

                    {/* Social Icons */}
                    <div className="flex flex-col gap-4">
                        {/* Search Bar */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full px-4 py-2 rounded-md bg-gray-800 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <svg
                                className="w-5 h-5 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
                                />
                            </svg>
                        </div>

                        {/* Follow Us Section */}
                        <div className="flex flex-col gap-2">
                            <h2 className="font-semibold text-gray-300 uppercase tracking-wider mb-2">Follow Us</h2>
                            <div className="flex gap-4">
                                {/* Instagram */}
                                <a href="#" className="hover:text-white transition duration-300">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.055 1.963.24 2.422.403a4.92 4.92 0 0 1 1.75 1.01 4.92 4.92 0 0 1 1.01 1.75c.164.458.348 1.25.403 2.42.058 1.26.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.055 1.17-.24 1.963-.403 2.422a4.922 4.922 0 0 1-1.01 1.75 4.922 4.922 0 0 1-1.75 1.01c-.458.164-1.25.348-2.42.403-1.26.058-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.055-1.963-.24-2.422-.403a4.92 4.92 0 0 1-1.75-1.01 4.92 4.92 0 0 1-1.01-1.75c-.164-.458-.348-1.25-.403-2.42C2.212 15.584 2.2 15.2 2.2 12s.012-3.584.07-4.85c.055-1.17.24-1.963.403-2.422a4.92 4.92 0 0 1 1.01-1.75 4.92 4.92 0 0 1 1.75-1.01c.458-.164 1.25-.348 2.42-.403C8.416 2.212 8.8 2.2 12 2.2zm0 1.8c-3.17 0-3.548.012-4.8.07-1.064.05-1.638.23-2.02.384a3.124 3.124 0 0 0-1.12.724 3.124 3.124 0 0 0-.724 1.12c-.154.382-.334.957-.384 2.02-.058 1.252-.07 1.63-.07 4.8s.012 3.548.07 4.8c.05 1.064.23 1.638.384 2.02.164.422.387.786.724 1.12.334.337.698.56 1.12.724.382.154.957.334 2.02.384 1.252.058 1.63.07 4.8.07s3.548-.012 4.8-.07c1.064-.05 1.638-.23 2.02-.384a3.124 3.124 0 0 0 1.12-.724 3.124 3.124 0 0 0 .724-1.12c.154-.382.334-.957.384-2.02.058-1.252.07-1.63.07-4.8s-.012-3.548-.07-4.8c-.05-1.064-.23-1.638-.384-2.02a3.124 3.124 0 0 0-.724-1.12 3.124 3.124 0 0 0-1.12-.724c-.382-.154-.957-.334-2.02-.384-1.252-.058-1.63-.07-4.8-.07z" />
                                        <circle cx="12" cy="12" r="3.2" />
                                        <circle cx="17.8" cy="6.2" r="1" />
                                    </svg>
                                </a>

                                {/* Facebook */}
                                <a href="#" className="hover:text-white transition duration-300">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M22 12c0-5.522-4.478-10-10-10S2 6.478 2 12c0 5.01 3.657 9.163 8.438 9.879v-6.99h-2.54v-2.89h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33v6.99C18.343 21.163 22 17.01 22 12z" />
                                    </svg>
                                </a>

                                {/* Twitter */}
                                <a href="#" className="hover:text-white transition duration-300">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M22.46 6c-.77.34-1.6.57-2.46.68a4.29 4.29 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.03 4.28 4.28 0 0 0-7.3 3.9 12.15 12.15 0 0 1-8.82-4.47 4.28 4.28 0 0 0 1.32 5.71 4.25 4.25 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.44 4.19 4.28 4.28 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98A8.59 8.59 0 0 1 2 19.54a12.09 12.09 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.38-.01-.57A8.68 8.68 0 0 0 24 5.57a8.4 8.4 0 0 1-2.54.7z" />
                                    </svg>
                                </a>

                                {/* Pinterest */}
                                <a href="#" className="hover:text-white transition duration-300">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.88 8.18 6.85 9.52-.09-.81-.17-2.06.03-2.95.18-.79 1.16-5.01 1.16-5.01s-.3-.61-.3-1.52c0-1.42.82-2.48 1.84-2.48.87 0 1.29.65 1.29 1.43 0 .87-.55 2.18-.83 3.4-.24 1.02.51 1.85 1.51 1.85 1.81 0 3.2-1.91 3.2-4.65 0-2.42-1.74-4.11-4.22-4.11-2.87 0-4.57 2.15-4.57 4.37 0 .87.33 1.8.74 2.31.08.1.09.19.07.29-.08.32-.27 1.02-.31 1.16-.05.19-.18.23-.41.14-1.53-.64-2.48-2.91-2.48-4.7 0-3.82 2.77-7.34 7.99-7.34 4.2 0 7.45 2.99 7.45 6.97 0 4.15-2.61 7.49-6.23 7.49-1.22 0-2.37-.63-2.76-1.38l-.75 2.87c-.27 1.05-1.01 2.36-1.51 3.16 1.13.35 2.33.54 3.57.54 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="mt-12 text-center text-gray-500 text-sm tracking-wider">
                    &copy; {new Date().getFullYear()} Verin. All Rights Reserved.
                    <img className="h-100  absolute  opacity-90 bl" src="https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/69022ae57386a56bcd42971f_dde3631909f9e732dbf431862c89002a_Verin%20Light.svg" alt="" />
                    <div className="backdrop-blur-sm  w-full h-20 mt-80 z-10 "></div>
                </div>
            </footer>


        </>
    )
}
export default footer