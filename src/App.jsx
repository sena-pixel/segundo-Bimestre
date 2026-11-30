import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Rodape from './components/Rodape';
import Home from './pages/Home';
import Personagens from './pages/Personagens';
import Jogos from './pages/Jogos';
import Umbrella from './pages/Umbrella';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personagens" element={<Personagens />} />
          <Route path="/jogos" element={<Jogos />} />
          <Route path="/umbrella" element={<Umbrella />} />
        </Routes>
      </main>
      <Rodape />
    </BrowserRouter>
  );
}

export default App;