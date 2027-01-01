
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import About from '../pages/about';
import Service from '../pages/service';
import Contacts from '../pages/contacts';
import Projects from '../pages/projects';
import Navbar from '../components/nav';
import Welcome from '../pages/welcome'

export function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Welcome />} />
        <Route path='/home' element={<Welcome />} />
        <Route path="/service" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>

    </BrowserRouter>

  );
}
export default App;