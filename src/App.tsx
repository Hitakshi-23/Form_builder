import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import CreateForm from "./pages/CreateForm";
import PreviewForm from "./pages/PreviewForm";
import MyForms from "./pages/MyForms";

export default function App() {
  return (
    <Provider store={store}>
      <Router>
        <div style={{ padding: 12, fontFamily: 'Arial, sans-serif' }}>
          <nav style={{ marginBottom: 12 }}>
            <Link to="/" style={{ marginRight: 8 }}>Home</Link>
            <Link to="/create" style={{ marginRight: 8 }}>Create</Link>
            <Link to="/preview" style={{ marginRight: 8 }}>Preview</Link>
            <Link to="/myforms">My Forms</Link>
          </nav>
          <Routes>
            <Route path="/" element={<CreateForm />} />
            <Route path="/create" element={<CreateForm />} />
            <Route path="/preview" element={<PreviewForm />} />
            <Route path="/myforms" element={<MyForms />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}