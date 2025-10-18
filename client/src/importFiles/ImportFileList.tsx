import { useImportFiles } from "./importFileHooks";

export const ImportFileList = () => {
  const { data, isLoading, error } = useImportFiles();

  if (isLoading) {
    return <div className="p-4">Loading import files...</div>;
  }

  if (error) {
    return (
      <div className="p-4 text-red-600">
        Error loading files: {error.message}
      </div>
    );
  }

  if (!data?.files || data.files.length === 0) {
    return <div className="p-4">No import files found</div>;
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        Import Files ({data.files.length})
      </h2>
      <div className="flex flex-col gap-3">
        {data.files.map((filePath) => (
          <div
            key={filePath}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="font-mono text-sm break-all">{filePath}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
