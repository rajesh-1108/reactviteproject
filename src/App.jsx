
import Hero from "./components/Hero";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Article from "./components/Article";
import Table from "./components/Table";
import Aside from "./components/Aside";
import Fooer from "./components/Fooer";




  

function App() {
  

  return (
 
  
   <>
   <Navbar />
   <Header />
   <Hero/>
    
   <div className="container flex flex-col md:flex-row mx-auto p-6 ">
    <main className="flex-auto">
      <Article/>
      <Table/>
   </main>
    <Aside/>
   </div >
  <Fooer/>
   
   </>
  
  );
}

export default App;
