import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import ProductList from "./components/ProductList";
import UploadForm from "./components/UploadForm";

export default function App() {
  const [refresh, setRefresh] = useState(0);

  return (
    <BrowserRouter>
      <div className="min-h-screen font-quicksand bg-gray-100 p-8">
        <h1 className="text-3xl text-gray-800 mb-8">Media Inventory Manager</h1>
        <UploadForm  onProductAdded={() => setRefresh(r => r + 1)}/>
        <ProductList key={refresh}/>
      </div>
    </BrowserRouter>
  );
}