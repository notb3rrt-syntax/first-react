

function ContactModal({ onClose }) {


    return (
        <>
            <div  
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"  onClick={onClose}>

           </div>

            <section className="fixed inset-0 z-50 flex items-center justify-center px-4">

                <div className="bg-gray-200 w-full max-w-2xl rounded-lg p-8">

                    <h1 className="text-2xl font-semibold">Send us a message</h1>
                    <p className="text-sm text-gray-500">
                        Choose the type of inquiry and tell us more about what you need.
                    </p>

                    <div className="mt-6 space-y-4">


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div>
                                <h1 className="text-sm font-normal">Name</h1>
                                <input
                                    className="h-12 w-full bg-gray-200 border border-gray-400 px-3"
                                    type="text"
                                    placeholder="Your Name"
                                />
                            </div>

                            <div>
                                <h1 className="text-sm font-normal">Email</h1>
                                <input
                                    className="h-12 w-full bg-gray-200 border border-gray-400 px-3"
                                    type="text"
                                    placeholder="Email"
                                />
                            </div>

                        </div>



                        <select className="h-12 w-full bg-gray-200 border border-gray-400 px-3">
                            <option className="text-gray-500">Type of Inquiry</option>
                            <option>First Choice</option>
                            <option>Second Choice</option>
                            <option>Third Choice</option>
                        </select>



                        <div>
                            <h1 className="text-sm font-normal">Message</h1>
                            <textarea
                                className="h-32 w-full border border-gray-400 mt-2 p-3"
                                placeholder="Additional notes"
                            ></textarea>
                        </div>



                        <div className="flex gap-2 text-xs">
                            <input type="checkbox" className="w-4 h-4 mt-1" />
                            <p>
                                By sending this form, I agree to the Terms of Service and Privacy Policy.
                            </p>
                        </div>



                        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">

                            <button className="cursor-pointer hover:scale-95 transition bg-black/80 text-white py-3 px-6">
                                SEND MESSAGE
                            </button>

                            <button
                                className=" cursor-pointer hover:scale-95 transition border border-gray-400 py-3 px-6 hover:bg-black/70 hover:text-white"
                                onClick={onClose}
                            >
                                CANCEL
                            </button>

                        </div>

                    </div>

                </div>

            </section>

        </>
    )
}
export default ContactModal