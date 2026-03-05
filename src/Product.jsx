

function product() {


    return (
        <>
            <section className="h-screen w-full  z-50 mt-190 absoloute bg-gray-200">
                <h1 className="text-5xl md:text-5xl font-serif font-bold text-gray-800 tracking-wide leading-tight drop-shadow-sm">
                    The Verin Wardrobe
                </h1>
                <p className="mt-4 text-gray-500 font-light text-lg md:text-xl leading-relaxed max-w-md">
                    An edit of essentials built to last. Each garment is designed with quiet
                    precision and a focus on effortless sophistication.
                </p>
                <div className="mt-5">
                    <div className="flex gap-2">
                        <h1 className="hover:border-black border-b-2 border-gray-200 duration-500 cursor-pointer text-center">
                            Clothes
                        </h1>
                    </div>

                    <div className="flex justify-center gap-10 mt-5">

                        {/* Card 1 */}
                        <div className="relative group">
                            <h1 className="absolute bg-white text-black z-20 ml-2 mt-2 animate-pulse px-2">
                                New
                            </h1>

                            <button className="absolute bottom-28 left-1/2 -translate-x-1/2
                         w-4/5 h-11 
                         bg-black text-white
                         rounded-md
                         opacity-0 group-hover:opacity-100
                         hover:bg-white hover:text-black
                         transition duration-500 z-20">
                                View Detail
                            </button>

                            <img
                                className="h-150 opacity-90 blur-[2px] hover:blur-none hover:opacity-100 duration-500"
                                src="https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/690773e040644487cf8bcb9d_Elegant%20Fashion%20Portrait.avif"
                                alt=""
                            />

                            <h1 className="font-semibold">Merino Wool knit Polo</h1>
                            <p className="text-gray-600 font-semibold">$ 165.00 USD</p>
                        </div>


                        {/* Card 2 */}
                        <div className="relative group">
                            <h1 className="absolute bg-white text-black z-20 ml-2 mt-2 px-2 animate-pulse">
                                New
                            </h1>

                            <button className="absolute bottom-28 left-1/2 -translate-x-1/2
                         w-4/5 h-11 
                         bg-black text-white
                         rounded-md
                         opacity-0 group-hover:opacity-100
                         hover:bg-white hover:text-black
                         transition duration-500 z-20">
                                View Detail
                            </button>

                            <img
                                className="h-150 opacity-90 blur-[2px] hover:blur-none hover:opacity-100 duration-500"
                                src="https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/6907703df863f58737f26526_Contemplative%20Portrait%20(1).avif"
                                alt=""
                            />

                            <h1 className="font-semibold">Structured Wool-Blend Trousers</h1>
                            <p className="text-gray-600 font-semibold">$ 245.00 USD</p>
                        </div>


                        {/* Card 3 */}
                        <div className="relative group">

                            <button className="absolute bottom-28 left-1/2 -translate-x-1/2
                         w-4/5 h-11 
                         bg-black text-white
                         rounded-md
                         opacity-0 group-hover:opacity-100
                         hover:bg-white hover:text-black
                         transition duration-500 z-20">
                                View Detail
                            </button>

                            <img
                                className="h-150 opacity-90 blur-[2px] hover:blur-none hover:opacity-100 duration-500"
                                src="https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/690772f2b877c8b1484ffabe_Stylish%20Portrait%20with%20Blue%20Sky.avif"
                                alt=""
                            />

                            <h1 className="font-semibold">Bomber Jacket</h1>
                            <p className="text-gray-600 font-semibold">$ 180.00 USD</p>
                        </div>

                    </div>
                </div>
                <h1 className=" text-center w-fit hover:border-black border-b-2 border-gray-200 duration-500 cursor-pointer mt-10">Accessories</h1>

                <div className="flex justify-center gap-10 mt-10">

                    {/* Card 1 */}
                    <div className="relative group w-80 overflow-hidden">
                        <button className="absolute bottom-32 left-1/2 -translate-x-1/2 
                       w-[85%] h-11 bg-white shadow-xl
                       opacity-0 group-hover:opacity-100
                       hover:scale-95 transition duration-500 z-20">
                            View Detail
                        </button>

                        <div className="overflow-hidden">
                            <img
                                className="h-[420px] w-full object-cover 
                   transition duration-700 group-hover:scale-110"
                                src="https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/690724a706c5bc0db3d3d7d7_Sunflower%20Pendant%20Necklace.avif"
                                alt="Sunflower pendant necklace"
                            />
                        </div>

                        <h1 className="font-semibold mt-4 text-lg">Navae Necklace</h1>
                        <p className="text-gray-600 font-semibold">$495.00 USD</p>
                    </div>


                    {/* Card 2 */}
                    <div className="relative group w-80 overflow-hidden">
                        <button className="absolute bottom-32 left-1/2 -translate-x-1/2 
                       w-[85%] h-11 bg-white shadow-xl
                       opacity-0 group-hover:opacity-100
                       hover:scale-95 transition duration-500 z-20">
                            View Detail
                        </button>

                        <div className="overflow-hidden">
                            <img
                                className="h-[420px] w-full object-cover 
                   transition duration-700 group-hover:scale-110"
                                src="https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/6907260496f08def56838d36_Black%20Leather%20Handbag.avif"
                                alt="Black leather handbag"
                            />
                        </div>

                        <h1 className="font-semibold mt-4 text-lg">Éloé Bag</h1>
                        <p className="text-gray-600 font-semibold">$275.00 USD</p>
                    </div>


                    {/* Card 3 */}
                    <div className="relative group w-80 overflow-hidden">
                        <button className="absolute bottom-32 left-1/2 -translate-x-1/2 
                       w-[85%] h-11 bg-white shadow-xl
                       opacity-0 group-hover:opacity-100
                       hover:scale-95 transition duration-500 z-20">
                            View Detail
                        </button>

                        <div className="overflow-hidden">
                            <img
                                className="h-[420px] w-full object-cover 
                   transition duration-700 group-hover:scale-110"
                                src="https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/690725e34cc7bc9a71464b6e_Elegant%20Black%20Handbag.avif"
                                alt="Elegant black handbag"
                            />
                        </div>

                        <h1 className="font-semibold mt-4 text-lg">Lunet Bag</h1>
                        <p className="text-gray-600 font-semibold">$175.00 USD</p>
                    </div>


                    {/* Card 4 */}
                    <div className="relative group w-80 overflow-hidden">
                        <button className="absolute bottom-32 left-1/2 -translate-x-1/2 
                       w-[85%] h-11 bg-white shadow-xl
                       opacity-0 group-hover:opacity-100
                       hover:scale-95 transition duration-500 z-20">
                            View Detail
                        </button>

                        <div className="overflow-hidden">
                            <img
                                className="h-[420px] w-full object-cover 
                   transition duration-700 group-hover:scale-110"
                                src="https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/6907247c56f332c74eed339a_Elegant%20Teardrop%20Pendant%20Necklace.avif"
                                alt="Elegant teardrop pendant necklace"
                            />
                        </div>

                        <h1 className="font-semibold mt-4 text-lg">Emar Necklace</h1>
                        <p className="text-gray-600 font-semibold">$495.00 USD</p>
                    </div>

                </div>

            </section >
        </>
    )
}
export default product