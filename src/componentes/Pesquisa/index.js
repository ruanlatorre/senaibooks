import styled from 'styled-components';
import Input from '../Input/index.js';
import { useState } from 'react';
import { livros } from './dadosPesquisa.js';

const PesquisaContainer = styled.section `
background-image: linear-gradiente(90deg, #002F52 35%, #326589 165%);
color: #FFF;
text-align: center;
padding: 35px 0;
width: 100%;
`
const Titulo = styled.h2 `
color: #FFF;
font-size: 36px;
text-align: center;
width: 100%
`

const SubTitulo = styled.h3 `
font-size: 16px;
font-weight: 500px;
margin-bottom: 40px;

`
const Resultado = styled.div `
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
    cursor: pointer;

    p {
        width: 200px;
    }
    
    img {
        width: 95px;
    }

    &:hover {
        border: 1px solid black;
    }
`


function Pesquisa() {
    const [livrosPesquisado, setLivrosPesquisados] = useState([]);
    return (
        <PesquisaContainer>
            <Titulo>Ja sabe por onde começar?</Titulo>
            <SubTitulo>Encontre seu livro em nossa estante</SubTitulo>
            <Input placeholder="Escreva sua próxima leitura:" onInput={evento => {
                const textoDigitado = evento.target.value
                const resultadoPesquisa = livros.filter(livro => livro.nome.includes(textoDigitado));
                setLivrosPesquisados(resultadoPesquisa);
                }}
                /* Código para filtrar caso exista o livro */ 
                /*Basicamente, ele filtra (filter) dos dados caso existe no array e verifica se a aquela palavra existe (includes). se existir, ele retorna verdadeiro,
                se não, falso */ 
            />
            {livrosPesquisado.map(livro => (
                <Resultado>
                    <img src={livro.src}></img>
                    <p>{livro.nome}</p>
                </Resultado>
            ))}
        </PesquisaContainer>
    );
}

export default Pesquisa;
