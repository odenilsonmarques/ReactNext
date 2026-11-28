# Documentação de Estudos: Projeto GitHub Explorer (React)

Este documento reúne o histórico completo de construção do projeto `repos-app`, os conceitos fundamentais do React aplicados em cada etapa e sugestões de evolução para continuar praticando.

## 1. Estrutura Atual do Projeto

```
repos-app/
└── src/
    ├── pages/
    │   ├── Main/          # Tela inicial: busca perfil do usuário e lista seus repositórios
    │   └── Repositorio/   # Tela secundária: busca repositórios específicos, salva e exibe em cards
    ├── services/
    │   └── api.js         # Configuração base do Axios (https://api.github.com)
    ├── App.js
    ├── index.js
    └── routes.js          # Gerenciamento de rotas com react-router-dom
```

## 2. Histórico Completo do Que Foi Construído

### Fase 1: Página `Main`, Rotas e Base da Página `Repositorio` (Concluído)

1. **Página `Main` (`src/pages/Main/index.js`):**
   * Busca dados do perfil na rota `/users/:username`.
   * Busca os repositórios públicos na rota `/users/:username/repos`.
   * Renderiza a lista utilizando `.map()` com a propriedade obrigatória `key={repo.id}`.
   * *(Lembrete de melhoria)*: Aplicar `.trim()` na variável do usuário antes de passá-la para a segunda requisição (`/repos`).

2. **Roteamento (`src/routes.js`) e Navegação:**
   * Rota `/repositorio` registrada apontando para `<Repositorio />`.
   * Navegação entre páginas utilizando `<Link to="/repositorio">` do `react-router-dom` (trocando de página sem recarregar o navegador).

3. **Estrutura Inicial de `Repositorio` (`src/pages/Repositorio/index.js`):**
   * Criação do formulário e do estado `novoRepo` utilizando a função nomeada `handleInputChange(event)`.

---

### Fase 2: Funcionalidades Completas da Página `Repositorio` (Concluído)

#### Passo 2: Busca de Repositórios e Renderização em Cards
1. **Estado da Lista:** Criado `const [repositorios, setRepositorios] = useState([]);` para armazenar os objetos retornados pela API.
2. **Validações no `handleSubmit(event)`:**
   * Uso de `event.preventDefault()` para impedir o reload do formulário.
   * Validação de campo vazio com `.trim()`.
   * **Prevenção de duplicados com `.some()`:** Verifica se `repo.full_name` já existe no array `repositorios` antes de chamar a API.
3. **Requisição na Rota de Repositório Específico:** Chamada na API usando `api.get('/repos/' + repoFormatado)` (ex: `/repos/facebook/react`).
4. **Atualização Imutável (Spread Operator):** Uso de `setRepositorios([...repositorios, response.data])` para manter os cards existentes e adicionar o novo, seguido de `setNovoRepo('')` para limpar o input.
5. **Renderização dos Cards:** Exibição dos dados (`owner.avatar_url`, `full_name`, `description`, `stargazers_count`, `forks_count` e `html_url`) percorrendo `repositorios` com `.map()`.

#### Passo 3: Persistência de Dados no `localStorage` com `useEffect`
1. **Carregamento Inicial:** O `useState` de `repositorios` foi iniciado com uma função que lê a chave `'@githubExplorer:repositorios'` do `localStorage` e converte o texto salvo de volta para array usando `JSON.parse()`.
2. **Sincronização Automática:** Criado um `useEffect` observando `[repositorios]` que converte o array para texto com `JSON.stringify()` e salva automaticamente no `localStorage` sempre que a lista sofre alteração.

#### Passo 4: Exclusão de Cards
1. **Remoção Imutável com `.filter()`:** Criada a função `handleDeleteRepo(id)` que gera um novo array mantendo apenas os repositórios cujo `id` seja diferente (`!==`) do item clicado.
2. **Evento no Botão:** Adicionado o botão **Excluir** dentro do `.map()` utilizando `onClick={() => handleDeleteRepo(repo.id)}` (com *arrow function* para evitar execução imediata ao renderizar).
3. **Sincronização Automática:** Graças ao `useEffect` configurado no Passo 3, a exclusão também atualiza o `localStorage` automaticamente.

## 3. Conceitos-Chave Dominados

* **`useState` (A Memória):** Guarda dados que atualizam a interface quando modificados (texto do input, lista de cards).
* **`useEffect` (A Reação Automática):** Executa ações automaticamente quando o componente carrega ou quando um estado específico sofre alteração, sem depender de um clique.
* **Imutabilidade no React:** Em vez de modificar arrays diretamente (`.push()` ou `.splice()`), criamos novos arrays com *Spread Operator* (`[...lista, item]`) ou `.filter()` para que o React detecte a mudança e atualize a tela.
* **Chaves no `localStorage`:** Uso do prefixo `@githubExplorer:repositorios` como boa prática para organizar os dados no navegador e evitar conflitos de nomes com outras aplicações rodando em `localhost`.

## 4. Ideias para Continuar Evoluindo o Projeto (Opcional)

Caso queira praticar novos recursos neste mesmo projeto no futuro:
* **Estilização:** Aplicar CSS ou *Styled Components* para transformar a lista em um grid de cards estilizado (ex: tema escuro estilo GitHub).
* **Estado de Carregamento (`loading`):** Criar um `useState(false)` para exibir `"Buscando..."` e desabilitar o botão enquanto a API responde.
* **Componentização (`props`):** Extrair o card do repositório para um componente separado em `src/components/RepoCard/index.js`.
* **Rota Dinâmica (`useParams`):** Criar uma página de detalhes (`/repositorio/:nome`) para listar as *issues* abertas de um repositório clicado.