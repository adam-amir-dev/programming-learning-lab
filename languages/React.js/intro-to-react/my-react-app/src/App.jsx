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
        price = {350}
      />
      <Service
        name="UI Design"
        description="We create beautiful user interface" 
        price = {150}
      />
      <Service
        name="UX Design"
        description="We create a great user experience projects" 
        price = {250}
      />
      <Footer />
    </>
  );
}


export default App
