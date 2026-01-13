import { BrowserRouter, Routes, Route } from "react-router-dom";


import Home from "./pages/Home";
import Filme from "./pages/Filme";
import Header from "./components/Header";
import NotFound from "./pages/NotFound";
import Favoritos from "./pages/Favoritos";

function RoutesApp() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />}></Route>
                <Route path="/filme/:id" element={<Filme />}></Route>
                <Route path="/favoritos" element={<Favoritos />}></Route>

                {/* Not Found */}
                <Route path="*" element={<NotFound />}></Route>
            </Routes>
        </BrowserRouter>
    )
}

export default RoutesApp