import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaPlus, FaStar, FaCodeBranch, FaTrash } from 'react-icons/fa';
import api from '../../services/api';
import './styles.css';

function Repositorio() {
    //Guarda o texto que o usuário digita no input
    const [novoRepo, setNovoRepo] = useState('');


    //Guarda a lista de repositório encontrado para exibir nos cards
    // Em vez de passar [] direto no useState, passamos uma função que verifica se já existe algo salvo no navegador. 
    // Se existir, converte de texto de volta para array com JSON.parse(); se não existir, começa como array vazio []:
    const [repositorios, setRepositorios] = useState(() => {

        const reposSalvos = localStorage.getItem('@githubExplorer:repositorios');
        return reposSalvos ? JSON.parse(reposSalvos) : [];

    });

    // Salva automaticamente no localStorage sempre que a lista mudar (adição ou exclusão)
    useEffect(() => {
        localStorage.setItem('@githubExplorer:repositorios', JSON.stringify(repositorios));
    }, [repositorios]);




    function handleInputChange(event) {
        setNovoRepo(event.target.value);
    }


    async function handleSubmit(event) {
        event.preventDefault();

        const repoFormatado = novoRepo.trim();

        if (!repoFormatado) {
            alert('Digite o nome do repositório (ex: facebook/react)');
            return;
        }

        //Verifica se o  repositório já foi adicionado para evitar duplicidade
        const jaExiste = repositorios.some(
            (repo) => repo.full_name.toLowerCase() === repoFormatado.toLowerCase()
        );

        if (jaExiste) {
            alert('Este repositório já está na sua lista');
            return;
        }

        try {
            //Na API do GitHub, a rota de um repositório específico é /repos/dono/nome-repo
            const response = await api.get(`/repos/${repoFormatado}`);

            //Mantém os repositórios anteriores e adiciona o novo
            setRepositorios([...repositorios, response.data]);

            // Limpa o campo de texto após adicionar
            setNovoRepo('');

        } catch (error) {
            console.log(error);
            alert('Repositório não encontrado. Use o formato: usuario/repositirio');
        }
    }

    // Remove o repositório pelo ID
    function handleDeleteRepo(id) {
        //Cria uma nova lista mantendo apenas os repositórios com ID diferente do que foi clicado
        const listaAtualizada = repositorios.filter((repo) => repo.id !== id);

        //Atualiza p estado (e o useEffect salva no localStorage automaticamente)
        setRepositorios(listaAtualizada);

    }


    return (
        <div className="repo-page-container">
            <Link to="/" className="back-link">
                <FaArrowLeft size={14} />
                Voltar para a busca de usuários
            </Link>
            <header className="repo-page-header">
                <h1>Meus Repositórios</h1>
                <p>Adicione repositórios no formato <strong>usuario/repositorio</strong></p>
            </header>

            {/* Conectamos a função handleSubmit a este formulario  */}
            <form className="add-repo-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Ex: facebook/react"
                    value={novoRepo}
                    onChange={handleInputChange}
                />

                <button type="submit">
                    <FaPlus size={14} />
                    Adicionar
                </button>
            </form>

            {/* LIat de card dos repositórios adicionados */}
            <div className="cards-grid">
                {repositorios.map((repo) => (
                    <div key={repo.id} className="repo-card">
                        <div>
                            <div className="card-header">
                                <img
                                    src={repo.owner.avatar_url}
                                    alt={repo.owner.login}
                                />
                                <h3>{repo.full_name}</h3>
                            </div>

                            <p className="card-description">
                                {repo.description || 'Sem descrição informada'}
                            </p>
                        </div>

                        <div>
                            <div className="card-metrics">
                                <span>
                                    <FaStar color="#e3b341" />
                                    {repo.stargazers_count}
                                </span>
                                <span>
                                    <FaCodeBranch />
                                    {repo.forks_count}
                                </span>
                            </div>

                            <div className="card-actions">
                                <a
                                    href={repo.html_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-github"
                                >
                                    Acessar no GitHub
                                </a>

                                <button
                                    type="button"
                                    className="btn-delete"
                                    title="Excluir repositório"
                                    onClick={() => handleDeleteRepo(repo.id)}
                                >
                                    <FaTrash size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Repositorio;