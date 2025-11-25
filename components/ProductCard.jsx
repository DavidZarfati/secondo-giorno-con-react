import ButtonCarrello from "./Button";
import style from "./ProductCard.module.css"

export default function ProductCard() {
    // console.log(style); ci permette di vedere che grazie a .module
    // aggiunto a ProductCard.card.css ceh diventa ProductCard.module.css
    // il foglio di stile diventa un oggetto a cui possiamo accedere tramite 
    // le sue chiavi ( in questo caso style.card) (l'oggetto si chiama style
    // perche io lo ho importato come style alla riga 2)

    return (
        <div className={style.card}>
            <hr />
            <h3 className={style.title}>nome prodotto</h3>
            <p>prezzo 10$</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum quasi neque facere praesentium quos, dicta, molestias ipsum harum quis magnam eius accusantium. Mollitia minus neque repellat facilis provident, tempora ex.</p>
            <ButtonCarrello />
        </div>
    )
}