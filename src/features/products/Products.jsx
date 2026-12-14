import Button from "../../shared/components/Button.jsx";

const Products = () => {

    return <>

        <header className='border-b h-16.25 px-6 flex justify-between items-center'>
            <div className='flex gap-3 items-center'>
                <span className="logo">MagazynLite</span>
                <nav>
                    <ul className='flex gap-2'>
                        <li className='cursor-pointer rounded-md p-2 hover:bg-[#D6F8F2] hover:text-[#003733]'>Produkty</li>
                        <li className='cursor-pointer rounded-md p-2 hover:bg-[#D6F8F2] hover:text-[#003733]'>Ruchy magazynowe</li>
                        <li className='cursor-pointer rounded-md p-2 hover:bg-[#D6F8F2] hover:text-[#003733]'>Kategorie</li>
                    </ul>
                </nav>
            </div>


            <div className="profile flex gap-2 items-center">
                <span>Jan Kowalski</span>
                <Button text="Wyloguj"/>
            </div>

        </header>



        {/*<Button text="Zapisz produkt"/>*/}
        {/*<Button text="Anuluj"/>*/}
        {/*<Button text="Usuń"/>*/}
        {/*<Button text="Disabled"/>*/}

    </>

}


export default Products;