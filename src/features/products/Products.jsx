import Header from "./components/Header.jsx";
import InfoPanel from "./components/InfoPanel.jsx";

const Products = () => {

    return <>
        <Header/>

        <h1>Stan magazynu</h1>
        <p>Przegląd produktów, aktualnych ilości oraz alertów niskiego stanu.</p>

        <div className="info flex gap-3 p-4">
            <InfoPanel title="Wszytkie produkty" info="6"/>
            <InfoPanel title="Niski stan" info="6"/>
            <InfoPanel title="Brak na stanie" info="6"/>
        </div>

        {/*<Button text="Zapisz produkt"/>*/}
        {/*<Button text="Anuluj"/>*/}
        {/*<Button text="Usuń"/>*/}
        {/*<Button text="Disabled"/>*/}
    </>

}


export default Products;