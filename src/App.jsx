import Header from "./components/Header";
import Footer from "./components/Footer";
import Button from "./components/Button";

 function App() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-semibold">Welcome to My App</h2>
        <Button text="Click Me" onClick={handleClick} />
      </main>
      <Footer />
    </div>
  );
}

export default App
