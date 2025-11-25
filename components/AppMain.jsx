import ProductCard from "./ProductCard"

function AppMain({ username, nationality }) {
    const styleobj = {
        backgroundColor: "black",
        color: "white"
    }
    return (
        <main>
            <div className="p-5" style={styleobj}>
                <h2 className="title">Ciao {username}</h2>
                <h2>{nationality === "italiano" ? "Ciao" : "Hello"} {username}</h2>
            </div>
            <section>
                <ProductCard />
                <ProductCard />
                <ProductCard />
            </section>
        </main>
    )
}
export default AppMain