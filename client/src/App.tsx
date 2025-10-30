import { ImportFileList } from "./importFiles/ImportFileList";

function App() {
  return (
    <div className="bg-gray-950 text-gray-300 min-h-screen">
      <div className="border-b border-gray-800 p-4">
        <h1 className="text-xl font-bold text-gray-100">Jellyfin Music Import</h1>
      </div>
      <ImportFileList />
    </div>
  );
}

export default App;
