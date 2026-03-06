import Image from "next/image";
import StudentsPage from "./components/StudentsPage";
import ProductsPage from "./components/ProductsPage";

export default function Home() {
  return (
    <>
      <StudentsPage/>
      <ProductsPage/>
    </>
  );
}
