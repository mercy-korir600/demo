import Image from "next/image";
import StudentsPage from "./components/StudentsPage";
import ProductsPage from "./components/ProductsPage";
import WasteReductionPage from "./components/WasteReductionPage";

export default function Home() {
  return (
    <>
      <StudentsPage/>
      <ProductsPage/>
      <ProductsPage/>
      <WasteReductionPage/>    
    </>
  );
}
