// O useState é um Hook do React que permite criar e controlar estados dentro de componentes funcionais.
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaSearch } from "react-icons/fa";
//importamos nossa instância do Axios.
import api from '../../services/api';
import './styles.css';


function Main() {

    //usuario:guarda o valor inicial
    //setUsuario:permiti atualizar este valor
    const [usuario, setUsuario] = useState('');

    // Estado responsável por armazenar os dados recebidos
    // Começa como null porque ainda não pesquisamos nenhum usuário
    const [usuarioEncontrado, setUsuarioEncontrado] = useState(null);


    //Estado responsável por armazenar os repositórios do usuário. Nesse caso estamos iniciando com um array vazio pq ainda nao temos repositórios carregados
    const [repositorio, setRepositorio] = useState([]);


    //função responsável por capturar o que foi digitado
    function handleInputChange(event) {

        // event: representa o evento ocorrido no campo.
        // event.target: representa o elemento que disparou o evento (nosso input).
        // event.target.value: contém o texto digitado.
        // setUsuario(): atualiza nosso estado
        setUsuario(event.target.value);
    }



    // função responsável por pesquisar um usuário no GitHub.
    async function handleSubmit(event) {
        // impede que o formulario recarregue a pagina.
        event.preventDefault();

        //verifica se o campo está vazio
        if (!usuario.trim()) {
            alert('Digite um nome de usuário');
            return;
        }

        try {
            //faz a reuisição para a API
            const response = await api.get(`/users/${encodeURIComponent(usuario.trim())}`);
            // Armazena os dados recebidos no estado.
            setUsuarioEncontrado(response.data);
            console.log(response.data);

            //Busca os repositórios desse mesmo usuário
            const responseRepos = await api.get(`/users/${encodeURIComponent(usuario)}/repos`);
            setRepositorio(responseRepos.data);
            console.log(responseRepos.data);


        } catch (error) {
            //Caso o usuário não for encontrado ou ocorra outro erro.
            console.log(error);

            setUsuarioEncontrado(null);
            setRepositorio([]);

            alert('Não foi possivel encontrar esse usuário.');

        }
    }


    // JSX responsável por renderizar a interface da página.
    return (
        <div className="main-container">
            <header className="main-header">
                <h1>
                    <FaGithub size={28} />
                    GitHub Explorer
                </h1>
                <Link to="/repositorio" className="nav-link">
                    Meus Repositórios
                </Link>
            </header>

            <p className="subtitle">Pesquise usuários e explore seus repositórios</p>

            <form className="search-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Digite o nome do usuário"
                    value={usuario}
                    // executa nossa função quando o usuário digita e atualiza o estado.
                    onChange={handleInputChange}
                />

                <button type="submit">
                    <FaSearch size={14} />
                    Pesquisar
                </button>
            </form>

            {/* Exibe os dados somente quando existir um usuário encontrado */}
            {usuarioEncontrado && (
                <div className="profile-card">

                    <img
                        src={usuarioEncontrado.avatar_url}
                        alt="Avatar do usuário"
                    />

                    <div className="profile-info">
                        <h2>{usuarioEncontrado.name || usuarioEncontrado.login}</h2>
                        <p className="profile-login">@{usuarioEncontrado.login}</p>
                        <p className="profile-bio">{usuarioEncontrado.bio || 'Não informada'}</p>
                        <div className="profile-stats">
                            <span>Repositórios públicos: <strong>{usuarioEncontrado.public_repos}</strong></span>
                            <a
                                href={usuarioEncontrado.html_url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Acessar perfil no GitHub
                            </a>
                        </div>
                    </div>
                </div>
            )}


            {/* Exibe a lista somente se houver pelo menos 1 repositório no array */}
            {repositorio.length > 0 && (
                <div className="repos-section">
                    <h3>Repositórios ({repositorio.length})</h3>

                    <ul className="repos-list">
                        {repositorio.map((repo) => (
                            <li key={repo.id} className="repo-item">
                                <div>
                                    <strong>{repo.name}</strong>
                                    <p>{repo.description || 'Sem descrição'}</p>
                                </div>
                                <a
                                    href={repo.html_url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Ver código
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

        </div>
    );
}

export default Main