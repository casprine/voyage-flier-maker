import "./App.css";
import {MenuControl} from "./components/menu-control";
import {PreviewPanel} from "./components/preview-panel";

function App() {
  return (
    <div className="flex debug h-screen">
      <MenuControl />
      <PreviewPanel />
    </div>
  );
}

export default App;
