// useParams é o Hook do React Router que lê os parâmetros dinâmicos da URL (ex: :repositorio)
import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FaArrowLeft, FaStar, FaCodeBranch, FaExclamationCircle } from 'react-icons/fa';
import api from '../../services/api';

function Detalhes() {

    // Captura o nome completo do repositório. O nome dentro das chaves deve ser exatamente igual ao definido na rota da URL (ex: "facebook/react")
    const { repositorio } = useParams();

    // Guarda os dados gerais do repositorio (começa com null enquanto carrega)
    const [repoData, setRepoData] = useState(null);

    // Guarda a lista de issues do repositório
    const [issues, setIssues] = useState([]);

    // Controla o estado de carregmanto da tela
    const [loading, setLoading] = useState(true)

    // Executa automaticamente assim que a página abre (ou se o parâmetro "repositorio" mudar)
    useEffect(() => {
        async function carregarDetalhes() {
            try {
                // Dispara as duas requisições em paralelo com Promise.all
                const [responseRepo, responseIssues] = await Promise.all([
                    api.get(`/repos/${repositorio}`),
                    api.get(`/repos/${repositorio}/issues`, {
                        params: {
                            state: 'open', // Traz apenas issues abertas
                            per_page: 10,  // Limita a 10 itens por página
                        },
                    }),
                ]);

                setRepoData(responseRepo.data);
                setIssues(responseIssues.data);
            } catch (error) {
                console.log(error);
                alert('Erro ao carregar os detalhes do repositório.');
            } finally {
                // Desativa o loading tanto se der certo quanto se der erro
                setLoading(false);
            }
        }

        carregarDetalhes();
    }, [repositorio]);// <-- Array de dependências

    // Enquanto a API não responde, exibe o aviso de carregamento
    if (loading) {
        return (
            <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
                <p>Carregando detalhes do repositório...</p>
            </div>
        );
    }

    // Caso ocorra algum erro e repoData continue null
    if (!repoData) {
        return (
            <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
                <Link to="/repositorio">Voltar</Link>
                <p>Não foi possível carregar este repositório.</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
            <Link to="/repositorio" style={{ color: '#58a6ff', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <FaArrowLeft size={14} />
                Voltar para Meus Repositórios
            </Link>

            {/* Cabeçalho com os dados do Repositório */}
            <header style={{ marginBottom: '32px' }}>
                <img
                    src={repoData.owner.avatar_url}
                    alt={repoData.owner.login}
                    width="80"
                    style={{ borderRadius: '50%', marginBottom: '12px' }}
                />
                <h1>{repoData.full_name}</h1>
                <p>{repoData.description || 'Sem descrição informada'}</p>

                <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
                    <span><FaStar color="#e3b341" /> {repoData.stargazers_count} estrelas</span>
                    <span><FaCodeBranch /> {repoData.forks_count} forks</span>
                    <span><FaExclamationCircle color="#3fb950" /> {repoData.open_issues_count} issues abertas</span>
                </div>
            </header>

            {/* Lista de Issues Abertas */}
            <section>
                <h2>Issues Abertas ({issues.length})</h2>

                {issues.length === 0 ? (
                    <p>Nenhuma issue aberta encontrada neste repositório.</p>
                ) : (
                    <ul style={{ listStyle: 'none', marginTop: '16px' }}>
                        {issues.map((issue) => (
                            <li key={issue.id} style={{ marginBottom: '16px', padding: '12px', border: '1px solid #30363d', borderRadius: '6px' }}>
                                <img
                                    src={issue.user.avatar_url}
                                    alt={issue.user.login}
                                    width="32"
                                    style={{ borderRadius: '50%', verticalAlign: 'middle', marginRight: '10px' }}
                                />
                                <strong>
                                    <a href={issue.html_url} target="_blank" rel="noreferrer">
                                        {issue.title}
                                    </a>
                                </strong>
                                <p style={{ fontSize: '13px', color: '#8b949e', marginTop: '6px' }}>
                                    Aberta por: {issue.user.login}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}

export default Detalhes;