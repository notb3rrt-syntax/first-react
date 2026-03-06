import { useState } from "react"
import Product from './Product'
import Footer from './footer'
import CartModl from './modal/CartModal'
import ContactModal from './modal/ContactModal'
import CartModal from "./modal/CartModal"




function App() {
    const products = [
        {
            id: 1,
            img: "https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/690773e040644487cf8bcb9d_Elegant%20Fashion%20Portrait.avif",
            name: "Merino Wool knit Polo",
            price: "$165.00 USD",
        },
        {
            id: 2,
            img: "https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/6907703df863f58737f26526_Contemplative%20Portrait%20(1).avif",
            name: "Structured Wool-Blend Trousers",
            price: "$245.00 USD",
        },
        {
            id: 3,
            img: "https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/690772f2b877c8b1484ffabe_Stylish%20Portrait%20with%20Blue%20Sky.avif",
            name: "Bomber Jacket",
            price: "$180.00 USD",
        },
    ];

    const Accessories = [
        {
            id: 1,
            img: "https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/690724a706c5bc0db3d3d7d7_Sunflower%20Pendant%20Necklace.avif",
            name: "Navae Necklace",
            price: "$495.00 USD",
        },
        {
            id: 2,
            img: "https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/6907260496f08def56838d36_Black%20Leather%20Handbag.avif",
            name: "Éloé Bag",
            price: "$275.00 USD",
        },
        {
            id: 3,
            img: "https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/690725e34cc7bc9a71464b6e_Elegant%20Black%20Handbag.avif",
            name: "Lunet Bag",
            price: "$175.00 USD",
        },
        {
            id: 4,
            img: "https://cdn.prod.website-files.com/6902210385039b18a05f1cfe/6907247c56f332c74eed339a_Elegant%20Teardrop%20Pendant%20Necklace.avif",
            name: "Emar Necklace",
            price: "$495.00 USD",
        },
    ];

    const [ShowModal, setShowModal] = useState(false);
   
  

    const OpenModal = () => {
        setShowModal(true);
    }
    const CloseModal = () => {
        setShowModal(false);

      
    }
    return (
        <>
            <header className="fixed top-0 left-0 w-full border-b border-gray-200 backdrop-blur-[1px] bg-white/10 z-50 shadow-sm">
                <nav className="flex justify-between items-center py-4 px-4 md:px-8">

                    {/* Logo */}
                    <div className="z-10">
                        <img
                            src="https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/69038f421a6e1efaa75566ac_Verin%20Dark%20Logo.svg"
                            alt="Verin Logo"
                            className="h-6 md:h-7"
                        />
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex gap-6">
                        <h1 className="cursor-pointer hover:border-b-2 hover:border-black transition duration-300">Home</h1>
                        <h1 className="cursor-pointer hover:border-b-2 hover:border-black transition duration-300">About</h1>
                        <h1 className="cursor-pointer hover:border-b-2 hover:border-black transition duration-300">Collection</h1>
                        <h1 className="cursor-pointer hover:border-b-2 hover:border-black transition duration-300">News</h1>
                        <h1
                            className="cursor-pointer hover:border-b-2 hover:border-black transition duration-300"
                            onClick={OpenModal}
                        >
                            Contact
                        </h1>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-4">

                        {/* Search */}
                        <svg
                            className="w-5 h-5 md:w-6 md:h-6 text-gray-800 hover:scale-110 transition duration-300"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeWidth="2" d="M21 21l-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />
                        </svg>

                        {/* Cart */}
                        <svg
                            className="w-5 h-5 md:w-6 md:h-6 text-gray-800 hover:scale-110 transition duration-300"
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

                        {/* Mobile Menu Icon */}
                        <svg
                            className="w-6 h-6 md:hidden cursor-pointer"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>

                    </div>
                </nav>
            </header>


            <section className="bg-[url('https://cdn.prod.website-files.com/6902210385039b18a05f1cdf/691341652635c1db1305270e_Coastal%20Elegance%20Scene.avif')] bg-center bg-cover h-screen w-full relative">

                <div className="absolute bottom-10 left-4 md:left-10 max-w-lg z-10">

                    {/* Heading */}
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight">
                        Dressed in Time, <br /> Not Trends
                    </h1>

                    {/* Subtext */}
                    <p className="mt-4 text-gray-200 font-semibold text-sm md:text-base">
                        Crafted with intention and quiet strength — a collection built
                        to move through seasons with grace and permanence.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-6">

                        <button className="h-11 px-6 md:px-8 bg-white text-black rounded-md hover:scale-95 transition duration-300">
                            EXPLORE COLLECTION
                        </button>

                        <button
                            onClick={OpenModal}
                            className="h-11 px-6 md:px-8 border border-white text-white rounded-md hover:bg-white hover:text-black transition duration-300"
                        >
                            CONTACT US
                        </button>

                    </div>

                </div>

            </section>


            {ShowModal &&
                <ContactModal onClose={CloseModal} />}
           
            <Product products={products} accessories={Accessories}/>
            <Footer />
            

        </>


    )
}
export default App