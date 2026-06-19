
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx"; 
function App() {  
  const name="Akshaya"
  return (
    <div className="App" >
      <h4> {name}'s  Restaurant</h4>
      <div className="Container">
     <Header />
     <Header />
     <Header />
     </div>

     <Footer />
    </div>
  );
}

export default App