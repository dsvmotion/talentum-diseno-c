import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Chrome";
import { TransitionProvider } from "@/lib/transition";
import Home from "@/pages/Home";

const Programas = lazy(() => import("@/pages/Programas"));
const Metodo = lazy(() => import("@/pages/Metodo"));
const Equipo = lazy(() => import("@/pages/Equipo"));
const Contacto = lazy(() => import("@/pages/Contacto"));

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <TransitionProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="programas" element={<Programas />} />
              <Route path="metodo" element={<Metodo />} />
              <Route path="equipo" element={<Equipo />} />
              <Route path="contacto" element={<Contacto />} />
              <Route path="*" element={<Home />} />
            </Route>
          </Routes>
        </Suspense>
      </TransitionProvider>
    </BrowserRouter>
  );
}
