import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Home from "./pages/Home";

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Helmet>
          <title>فیت‌پرو — باشگاه لوکس فیتنس تهران</title>
          <meta
            name="description"
            content="باشگاه حرفه‌ای فیت‌پرو — بدنسازی، کراس فیت، تمرین خصوصی و عضویت VIP با تجهیزات مدرن و مربیان حرفه‌ای"
          />
        </Helmet>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
