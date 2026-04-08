import React from 'react';
import UstMenu from './components/UstMenu';
import Main from './components/Main';
import Kurumsal from './components/Kurumsal';
import References from './components/References';
import Benefits from './components/Benefits';
import BlogPreview from './components/BlogPreview';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import AltMenu from './components/AltMenu';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-slate-50">
      <UstMenu />
      <main>
        <Main />
        <Kurumsal />
        <References />
        <Benefits />
        <BlogPreview />
        <FAQ />
        <Contact />
      </main>
      <AltMenu />
    </div>
  );
};

export default App;