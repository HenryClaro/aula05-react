import "./App.css"
import Card from "./components/Card"
import mistborn from "./assets/mistborn.jpg"
import chico from "./assets/chico.jpg"
import corinthians from "./assets/corinthians.jpg"

function App() {
    return (
        <div className="app">
            <Card image={mistborn} title="Mistborn" quantity={5}>
                Em um mundo dominado por um império imortal, uma jovem ladra descobre que possui poderes extraordinários. Ao lado de um grupo de rebeldes, ela se envolve em um plano para desafiar o Senhor Soberano.
            </Card>

            <Card image={chico} title="Chico Bento" quantity={8}>
                Chico Bento é um garoto simples e divertido que vive na Vila Abobrinha, cercado por seus amigos e pela natureza. Suas histórias mostram a vida no campo, suas aventuras e a importância da amizade.
            </Card>

            <Card image={corinthians} title="Manto Alvinegro" quantity={3}>
                O livro conta um pouco da história do Corinthians, mostrando momentos importantes do clube e a paixão que existe entre o time e sua torcida. Uma leitura para quem gosta de futebol e do Timão.
            </Card>
        </div>
    )
}

export default App