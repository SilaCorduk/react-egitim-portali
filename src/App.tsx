import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AnaSayfa from './pages/AnaSayfa';
import PropsSayfasi from './pages/PropsSayfasi';
import DongulerSayfasi from './pages/DongulerSayfasi';
import MapAktivite from './pages/MapAktivite'; 
import PropsAktivite from './pages/PropsAktivite';
import RenderSayfasi from './pages/RenderSayfasi';
import RenderAktivite from './pages/RenderAktivite';
import ReactNedir from './pages/ReactNedir';
import ReactAktivite from './pages/ReactAktivite';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AnaSayfa />} />
        <Route path="/props" element={<PropsSayfasi />} />
        <Route path="/dongu" element={<DongulerSayfasi />} />
        <Route path="/map-lab" element={<MapAktivite />} />
        <Route path="/props-lab" element={<PropsAktivite />} />
        <Route path="/react-nedir" element={<ReactNedir />} />
        
        {/* EKSİK OLAN SATIR BURASIYDI, EKLEDİM: */}
        <Route path="/react-aktivite" element={<ReactAktivite />} />

        <Route path="/render" element={<RenderSayfasi />} />
        <Route path="/render-lab" element={<RenderAktivite />} />
      </Routes>
    </Router>
  );
}

export default App;