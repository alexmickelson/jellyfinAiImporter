import { useImportFilesQuery } from "./importFileHooks";
import { ImportFileItem } from "./ImportFileItem";

export const ImportFileList = () => {
  const { data, isLoading, error } = useImportFilesQuery();

  if (isLoading) {
    return <div className="p-4 text-gray-400">Loading import files...</div>;
  }

  if (error) {
    return (
      <div className="p-4 text-red-400">
        Error loading files: {error.message}
      </div>
    );
  }

  if (!data?.files || data.files.length === 0) {
    return <div className="p-4 text-gray-400">No import files found</div>;
  }

  return (
    <div className="p-4 space-y-3">
      <h2 className="text-xl font-bold text-gray-200 mb-3">
        Import Files ({data.files.length})
      </h2>
      <div className="flex flex-col gap-2">
        {data.files.map((filePath) => (
          <ImportFileItem key={filePath} filePath={filePath} />
        ))}
      </div>
    </div>
  );
};
