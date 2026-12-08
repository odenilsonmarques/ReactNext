// useParams é o Hook do React Router que lê os parâmetros dinâmicos da URL (ex: :repositorio)
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

function Detalhes() {
    // O nome dentro das chaves deve ser exatamente igual ao definido na rota (:repositorio)
    const { repositorio } = useParams();

    return (
        <div style={{ maxWidth: '720px', margin: '40px auto', padding: '0 20px' }}>
            <Link to="/repositorio" style={{ color: '#58a6ff', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <FaArrowLeft size={14} />
                Voltar para Meus Repositórios
            </Link>

            <h1>Detalhes do Repositório</h1>
            <p>Repositório selecionado: <strong>{repositorio}</strong></p>
        </div>
    );
}

export default Detalhes;