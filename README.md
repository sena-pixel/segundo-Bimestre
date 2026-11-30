# ☣️ Biohazard Archive — Dossiê Resident Evil

Portal informativo desenvolvido em **React** com estética inspirada no universo de *Resident Evil*. O projeto funciona como um banco de dados interativo (SPA) reunindo registros sobre os sobreviventes, os jogos clássicos da franquia e os incidentes envolvendo a Corporação Umbrella.

## 🚀 Funcionalidades

- **Navegação SPA (Single Page Application):** Transição instantânea entre páginas sem recarregamento utilizando `react-router-dom`.
- **Páginas Temáticas:**
  - **Início:** Apresentação do arquivo confidencial de Raccoon City.
  - **Personagens:** Perfis dos principais agentes e sobreviventes (Leon S. Kennedy, Jill Valentine, Claire Redfield, entre outros) construídos com componentes reutilizáveis.
  - **Jogos:** Linha do tempo e marcos principais da saga *survival horror*.
  - **Umbrella Corp:** Dossiê sobre a corporação farmacêutica e suas armas bio-orgânicas.
- **Estilização Modular:** Estilos isolados por componente com **CSS Modules** e tema escuro personalizado.

## 🛠️ Tecnologias Utilizadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router DOM](https://reactrouter.com/)
- CSS Modules

## 📂 Estrutura de Pastas

```text
dossie-resident-evil/
├── public/
├── src/
│   ├── assets/          # Imagens locais dos personagens e elementos visuais
│   ├── components/      # Componentes fixos e reutilizáveis (Navbar, Rodape, CardPersonagem)
│   ├── pages/           # Páginas da aplicação (Home, Personagens, Jogos, Umbrella)
│   ├── App.jsx          # Configuração das rotas principais
│   ├── index.css        # Reset global e variáveis base
│   └── main.jsx         # Ponto de entrada da aplicação
├── index.html
└── package.json
