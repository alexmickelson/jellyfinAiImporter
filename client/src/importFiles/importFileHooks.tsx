import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { z } from "zod";

export const jellyfinMetadataSchema = z.object({
  artist: z.string().optional(),
  album: z.string().optional(),
  track: z.string().optional(),
  trackNumber: z.number().optional(),
  year: z.number().optional(),
  genre: z.array(z.string()).optional(),
  albumArtist: z.string().optional(),
  discNumber: z.number().optional(),
  musicBrainzTrackId: z.string().optional(),
  musicBrainzAlbumId: z.string().optional(),
  musicBrainzArtistId: z.string().optional(),
  musicBrainzReleaseId: z.string().optional(),
});

export type JellyfinMetadata = z.infer<typeof jellyfinMetadataSchema>;

const importFilesResponseSchema = z.object({
  files: z.array(z.string()),
});

const updateMetadataResponseSchema = z.object({
  message: z.string(),
  metadata: jellyfinMetadataSchema,
});

export const importFileKeys = {
  importFiles: ["importFiles"],
  importFile: (filePath: string) => ["importFile", filePath],
  metadata: (filePath: string) => ["metadata", filePath],
}

export const useImportFilesQuery = () => {
  return useQuery({
    queryKey: importFileKeys.importFiles,
    queryFn: async () => {
      const { data } = await axios.get("/api/imports");
      return importFilesResponseSchema.parse(data);
    },
  });
};

export const useImportFileDataQuery = (filePath: string) => {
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

export const useJellyfinMetadataQuery = (filePath: string) => {
  return useQuery({
    queryKey: importFileKeys.metadata(filePath),
    queryFn: async () => {
      const { data } = await axios.get("/api/imports/metadata", {
        params: { path: filePath },
      });
      return jellyfinMetadataSchema.parse(data);
    },
  });
};

export const useUpdateJellyfinMetadataMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ filePath, metadata }: { filePath: string; metadata: JellyfinMetadata }) => {
      const validatedMetadata = jellyfinMetadataSchema.parse(metadata);
      const { data } = await axios.put("/api/imports/metadata", validatedMetadata, {
        params: { path: filePath },
      });
      return updateMetadataResponseSchema.parse(data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: importFileKeys.metadata(variables.filePath) });
    },
  });
};
