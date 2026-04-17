import './App.css'
import Navbar from "./component/navbar"
import Footer from "./component/footer"
import Card from "./component/card"

function App() {

  return (
    <>
      <Navbar />
      <div className="cards">
      <Card title="card1" description="card1desc" />
      <Card title="card2" description="card22desc" />
      <Card title="card3" description="card23desc" />
      <Card title="card4" description="card24desc" />
    </div >
      <Footer />
    </>
  );
}

export default App
