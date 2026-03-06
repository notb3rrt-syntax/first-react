import { useState } from "react";
import CartModal from "./modal/CartModal"
import NewModal from "./modal/NewModal";
function Product({ products, accessories }) {

    const [ShowCartModal, setShowCartModal] = useState(false)
    const [ShowNewModal, setShowNewModal] = useState(false)
    const [selectedName, setSelectedName] = useState(null);

    const openCartModal = (product,) => {
        setSelectedName(product, );
        setShowCartModal(true);
    };

    const closeCartModal = () => {
        setShowCartModal(false);
    };
     const openNewModal = (accessories) => {
        setSelectedName(accessories );
        setShowCartModal(true);
    };

    const closeNewModal = () => {
        setShowCartModal(false);
    };


    return (
        <section className="w-full bg-gray-200 py-20 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">

                <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 tracking-wide leading-tight">
                    The Verin Wardrobe
                </h1>

                <p className="mt-4 text-gray-500 font-light text-base md:text-lg leading-relaxed max-w-xl">
                    An edit of essentials built to last. Each garment is designed with quiet
                    precision and a focus on effortless sophistication.
                </p>

                <div className="mt-6">
                    <h1 className="hover:border-black border-b-2 border-gray-200 duration-500 cursor-pointer w-fit">
                        Clothes
                    </h1>
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
                    {products.map((product) => (
                        <div key={product.id} className="relative group">

                            <h1 className="absolute bg-white text-black z-20 ml-2 mt-2 px-2 animate-pulse">
                                New
                            </h1>

                            <button
                                className="absolute bottom-28 left-1/2 -translate-x-1/2
                                    w-4/5 h-11 bg-black text-white rounded-md
                                    opacity-0 group-hover:opacity-100
                                    hover:bg-white hover:text-black
                                    transition duration-500 z-20" onClick={() => openCartModal(product)}>
                                View Detail
                            </button>

                            <img
                                className="w-full h-[420px] object-cover opacity-90 blur-[2px]
                                    hover:blur-none hover:opacity-100 duration-500"
                                src={product.img}
                                alt={product.name}
                            />

                            <h1 className="font-semibold mt-3">{product.name}</h1>
                            <p className="text-gray-600 font-semibold">{product.price}</p>

                        </div>
                    ))}
                </div>


                <h1 className="text-center w-fit mx-auto hover:border-black border-b-2 border-gray-200 duration-500 cursor-pointer mt-20">
                    Accessories
                </h1>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
                    {accessories.map((item) => (
                        <div key={item.id} className="relative group overflow-hidden">

                            <button
                                className="absolute bottom-28 left-1/2 -translate-x-1/2
                w-[85%] h-11 bg-white shadow-xl
                opacity-0 group-hover:opacity-100
                hover:scale-95 transition duration-500 z-20" onClick={() => openNewModal(accessories)}>
                                View Detail
                            </button>

                            <img
                                className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-110"
                                src={item.img}
                                alt={item.name}
                            />

                            <h1 className="font-semibold mt-4 text-lg">{item.name}</h1>
                            <p className="text-gray-600 font-semibold">{item.price}</p>

                        </div>
                    ))}
                </div>

            </div>
            {ShowCartModal
             && <CartModal onClose={closeCartModal} product={selectedName}/>}
             {ShowNewModal &&
             <NewModal onClosed={closeCartModal}  accessories={selectedName}/>}
        </section>
    );
}

export default Product;