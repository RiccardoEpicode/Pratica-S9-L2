import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import MyNav from "./components/NavFooter/MyNav";
import Footer from "./components/NavFooter/Footer";
import Welcome from "./components/Welcome";

import AllTheBooks from "./components/AllTheBooks";

import fantasyBooks from "./data/books/fantasy.json";
import horrorBooks from "./data/books/horror.json";
import historyBooks from "./data/books/history.json";
import romanceBooks from "./data/books/romance.json";
import scifiBooks from "./data/books/scifi.json";
import BackToTop from "./components/BackToTop";

function App() {
  return (
    <>
      <MyNav />
      <Welcome />

      <AllTheBooks props={{ books: fantasyBooks, category: "Fantasy" }} />
      <AllTheBooks props={{ books: horrorBooks, category: "Horror" }} />
      <AllTheBooks props={{ books: historyBooks, category: "History" }} />
      <AllTheBooks props={{ books: romanceBooks, category: "Romance" }} />
      <AllTheBooks props={{ books: scifiBooks, category: "Sci-Fi" }} />

      <BackToTop />

      <Footer />
    </>
  );
}

export default App;
