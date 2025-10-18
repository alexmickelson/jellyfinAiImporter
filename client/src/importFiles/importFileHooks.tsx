import { useQuery } from "@tanstack/react-query";
import axios from "axios";


export const importFileKeys = {
  importFiles: ["importFiles"],
  importFile: (filePath: string) => ["importFile", filePath],
}

export const useImportFiles = () => {
  return useQuery({
    queryKey: importFileKeys.importFiles,
    queryFn: async () => {
      const { data } = await axios.get<{ files: string[] }>("/api/imports");
      return data;
    },
  });
};

export const useImportFileData = (filePath: string) => {
  return useQuery({
    queryKey: importFileKeys.importFile(filePath),
    queryFn: async () => {
      const { data } = await axios.get("/api/imports/file", {
        params: { path: filePath },
        responseType: "blob",
      });
      return data;
    },
  });
};
