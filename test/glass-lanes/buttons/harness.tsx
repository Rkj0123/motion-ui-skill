import { createRoot } from "react-dom/client";
import "../../../lib/foundation.css";
import "./harness.css";

const params = new URLSearchParams(location.search);
document.documentElement.dataset.theme = params.get("theme") || "light";
import Preview from "../../../components/previews/liquid-glass/glass-bookmark-save-button.preview";
createRoot(document.getElementById("app")!).render(<><section><Preview /></section><section><Preview /></section></>);
