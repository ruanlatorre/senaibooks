import Logo from './componentes/index.js'
import './App.css';
import perfil from './imagens/perfil.svg';
import sacola from './imagens/sacola.svg';
const textoOpcoes = ['CATEGORIAS', 'FAVORITO', 'MINHA INSTANTE'];


const icones = [perfil, sacola];

function App() {
  return (
    <div className='App'>
      <header className='App-header'>
        <Logo />
        <ul className='opcoes'>
          {textoOpcoes.map((texto) => (
          <li className='opcao'><p>{texto}</p></li> 
        ))}

        {/*Exemplo de refatoração de código usando .map() que percorre o array e exibe dentro do li*/}
        </ul>

        <ul className='icones'>
          {icones.map((icones) => (
            <li className='icone'><img src={icones}></img></li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;

