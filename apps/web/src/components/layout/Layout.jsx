import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ChatLauncher from '../../features/chat/ChatLauncher.jsx';

export default function Layout() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Navbar />
      <main id="contenido" className="container main">
        <Outlet />
      </main>
      <Footer />
      <ChatLauncher />
    </>
  );
}