import Header from './components/Header.jsx';
import Hero from './components/body.jsx';
import Footer from './components/footer.jsx';
import Service from './components/Service.jsx';

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Service
        name="Web Development"
        description="We build modern business website " 
      />
      <Service
        name="UI Design"
        description="We create beautiful user interface" 
      />
      <Footer />
    </>
  );
}


export default App
