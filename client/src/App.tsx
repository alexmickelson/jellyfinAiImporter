import { ImportFileList } from "./importFiles/ImportFileList";

function App() {
  return (
    <div className="bg-gray-950 text-gray-300 h-screen w-screen">
      <h1>Jellyfin Music Import</h1>
      <ImportFileList />
    </div>
  );
}

export default App;
