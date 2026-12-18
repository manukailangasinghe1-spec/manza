import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Download } from './pages/Download';
import { GuideList, GuidePage } from './pages/Guides';
import { About, Contact, NotFound, Privacy, Terms } from './pages/Legal';
import { Templates } from './pages/Templates';
import { Screenshots } from './pages/Screenshots';
import { News } from './pages/News';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="download" element={<Download />} />
          <Route path="templates" element={<Templates />} />
          <Route path="screenshots" element={<Screenshots />} />
          <Route path="whats-new" element={<News />} />
          <Route path="guides" element={<GuideList />} />
          <Route path="guides/:slug" element={<GuidePage />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
