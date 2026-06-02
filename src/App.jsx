import Header from "./components/Header";
import Profile from "./components/Profile";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="container">
      <div className="card">
        <Header />
        <Profile />
        <Footer />
      </div>
    </div>
  );
}

export default App;