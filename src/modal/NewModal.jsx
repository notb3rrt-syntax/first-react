

function NewModal({ onClosed, accessories}) {


    return (
        <>
            <section className="h-screen w-full bg-white z-50 top-0 left-0 fixed">
                <div className="flex gap-5 justify-center">
                    <div className="h-screen py-10 px-10">
                        <img className="border-5 w-150 h-170"
                            src={item.img} alt="" />
                    </div>
                    <div className="py-20 pb-20">

                        <div className="h-150 bg-gray-200 w-150  px-5 py-10">
                            <h1 className="text-4xl font-bold">{item.name}</h1>
                            <p className="border-b-1 py-5 border-gray-400">{item.price}</p>
                            <h1 className="text-sm font-normal py-5">Quantity</h1>
                            <input className="h-10 w-full border bg-white border-gray-400 " type="number" />
                            <span className="text-gray-400">_____________________________________________________________________________________</span>
                            <div className="flex justify-center gap-2 py-5">
                                <a
                                    href="#"
                                    className="group relative px-20  hover:scale-95 duration-500 py-3 border-2 mt-6 text-white bg-black font-semibold overflow-hidden inline-block"
                                >
                                    <span className="block h-6 overflow-hidden relative">

                                        <span className="block transition-transform duration-500 group-hover:-translate-y-full">
                                            Add to Cart
                                         </span>

                                        <span className="block absolute top-full left-0 w-full transition-transform duration-500 group-hover:-translate-y-full">
                                            Add to Cart
                                        </span>

                                    </span>
                                </a>
                                <a
                                    href="#"
                                    className="group relative px-20 py-3 border-2 hover:scale-95 duration-500 mt-6 text-black font-semibold overflow-hidden inline-block"
                                >
                                    <span className="block h-6 overflow-hidden relative">

                                        <span className="block transition-transform duration-500 group-hover:-translate-y-full">
                                            Buy Now
                                        </span>

                                        <span className="block absolute top-full left-0 w-full transition-transform duration-500 group-hover:-translate-y-full">
                                            Buy Now
                                        </span>

                                    </span>
                                </a>
                            </div>
                            <button className="bg-black text-white py-2 px-5 mt-40 ml-115 hover:scale-105 duration-500" onClick={onClosed}>RETURN</button>
                        </div>


                    </div>
                </div>









            </section>
        </>
    )
}
export default NewModal