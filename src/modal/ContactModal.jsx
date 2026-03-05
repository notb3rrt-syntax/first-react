

function ContactModal({ onClose }) {


    return (
        <>
            <div className="bg-black/90 blur h-screen w-full top-0 z-30 fixed" onClick={onClose}></div>
            <section className="fixed top-20 left-130 z-50 w-150 bg-gray-200 h-150 pt-10  px-10">
                <h1 className="text-2xl">Send us a message</h1>
                <p className="text-sm font-normal text-gray-500">Choose the type of inquiry and tell us more about what you need.</p>

                <div className="">
                    <div className="flex justify-start gap-20 mt-2">
                        <div>

                            <h1 className="text-sm font-normal">Name</h1>
                            <input className="h-15  w-50 bg-gray-200 border border-gray-400" type="text" placeholder="Your Name" />
                        </div>
                        <div className="ml-10">

                            <h1 className="text-sm font-normal">Email</h1>
                            <input className=" h-15 w-50 bg-gray-200 border border-gray-400" type="text" placeholder="Email" />
                        </div>
                    </div>
                    <select name="" id="" className="h-15 w-full bg-gray-200 border border-gray-400 mt-2">
                        <option value="" className="text-gray-500">Type of Inquiry</option>
                        <option value="">Firat Choice</option>
                        <option value="">Second Choice</option>
                        <option value="">Third Choice</option>
                    </select>
                    <h1 className="text-sm font-normal mt-2">Message</h1>
                    <input type="text" className="h-50 w-full border-1 border-gray-400 mt-2" placeholder="Additional notes" />
                    <div className="flex gap-2 text-xs font-normal">

                    <input type="checkbox" className="" />
                    <p>By sending this form, I agree to the Terms of Service and Privacy Policy.</p>
                    </div>

                    <div className="flex justify-center gap-10 mt-2">
                        <button className=" hover:scale-90 duration-500 hover:text-white bg-black/60 py-5 px-10">SEND MESSAGE</button>
                        <button className=" hover:scale-90 duration-500 bg-gray-200 hover:bg-black/60 hover:text-white border border-gray-400 py-5 px-5" onClick={onClose}>CANCEL</button>
                    </div>

                </div>
            </section>

        </>
    )
}
export default ContactModal