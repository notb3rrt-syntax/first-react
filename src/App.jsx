import { useState } from "react"
import Product from './Product'
import Footer from './footer'
import ContactModal from './modal/ContactModal'




function App() {
    const names = [
    ]

    const [ShowModal, setShowModal] = useState(false);

    const OpenModal = () => {
        setShowModal(true);
    }
    const CloseModal = () => {
        setShowModal(false);
    }
    return (
        <>
            <header className="fixed top-0 left-0 w-full border-b border-gray-200 backdrop-blur-sm bg-white/30 z-100 shadow-sm">
                <nav className="flex justify-between items-center py-5 px-8">

                    {/* Logo */}
                    <div className="z-10">
                        <img
                            src="https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/69038f421a6e1efaa75566ac_Verin%20Dark%20Logo.svg"
                            alt="Verin Logo"
                            className="h-7"
                        />
                    </div>



                    <div className="flex gap-5">
                        <h1 className="cursor-pointer hover:border-b-2 hover:border-black hover:text-black transition duration-300">Home</h1>
                        <h1 className="cursor-pointer hover:border-b-2 hover:border-black hover:text-black transition duration-300">About</h1>
                        <h1 className="cursor-pointer hover:border-b-2 hover:border-black hover:text-black transition duration-300">Collection</h1>
                        <h1 className="cursor-pointer hover:border-b-2 hover:border-black hover:text-black transition duration-300">News</h1>
                        <h1 className="cursor-pointer hover:border-b-2 hover:border-black hover:text-black transition duration-300" onClick={OpenModal}>Contact</h1>
                    </div>

                    {/* Icons */}
                    <div className="flex gap-4">
                        {/* Search Icon */}
                        <svg
                            className="w-6 h-6 text-gray-800 hover:scale-110 transition duration-300"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeWidth="2" d="M21 21l-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />
                        </svg>

                        {/* Cart Icon */}
                        <svg
                            className="w-6 h-6 text-gray-800 hover:scale-110 transition duration-300"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9 10V6a3 3 0 0 1 3-3 3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12z"
                            />
                        </svg>
                    </div>

                </nav>
            </header>
            <section className="bg-[url('https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/691341652635c1db1305270e_Coastal%20Elegance%20Scene.avif')] bg-center bg-cover h-screen w-full top-0 absolute ">
                <div className="ml-5 absolute bottom-10 max-w-xl z-10">

                    {/* Heading */}
                    <h1 className="text-6xl font-semibold text-white leading-tight">
                        Dressed in Time, <br /> Not Trends
                    </h1>

                    {/* Subtext */}
                    <p className="mt-4 text-gray-200 font-semibold">
                        Crafted with intention and quiet strength — a collection built
                        to move through seasons with grace and permanence.
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 mt-6">
                        <button className="h-11 px-8 bg-white text-black rounded-md 
                       hover:scale-95 transition duration-300">
                            EXPLORE COLLECTION
                        </button>

                        <button onClick={OpenModal} className="h-11 px-8 border border-white text-white rounded-md 
                       hover:bg-white hover:text-black transition duration-300">
                            CONTACT US
                        </button>
                    </div>

                </div>

            </section>


            {ShowModal &&
                <ContactModal onClose={CloseModal} />}
            <Product />
            <Footer />

        </>


    )
}
export default App