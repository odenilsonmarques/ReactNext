// Importa os ícones da biblioteca react-icons (estrela, fork e lixeira).
import { FaStar, FaCodeBranch, FaTrash } from 'react-icons/fa';

// Importa o CSS exclusivo deste componente, mantendo os estilos do card isolados do restante da aplicação.
import './styles.css';

// Componente reutilizável responsável por exibir o card de um único repositório.
// Ele é um "componente filho" que recebe via desestruturação duas props enviadas pela página Repositorio:
// - repo: objeto contendo os dados do repositório vindos da API do GitHub.
// - onDelete: função que remove este repositório da lista principal quando o usuário clica em excluir.
function RepoCard({ repo, onDelete }) {
    return (
        <div className="repo-card">
            {/* Bloco superior: avatar, nome completo e descrição do projeto */}
            <div>
                <div className="card-header">
                    <img
                        src={repo.owner.avatar_url}
                        alt={repo.owner.login}
                    />
                    <h3>{repo.full_name}</h3>
                </div>

                {/* Caso o repositório não tenha descrição cadastrada no GitHub, exibe um texto padrão */}
                <p className="card-description">
                    {repo.description || 'Sem descrição informada'}
                </p>
            </div>

            {/* Bloco inferior: métricas (estrelas/forks) e botões de ação */}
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
                    {/* Link externo para abrir o repositório no GitHub em uma nova aba */}
                    <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-github"
                    >
                        Acessar no GitHub
                    </a>

                    {/* Botão de exclusão: usamos uma arrow function () => onDelete(repo.id) para que a função
                        só seja executada no momento do clique, enviando o ID deste card para o componente pai */}
                    <button
                        type="button"
                        className="btn-delete"
                        title="Excluir repositório"
                        onClick={() => onDelete(repo.id)}
                    >
                        <FaTrash size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RepoCard;