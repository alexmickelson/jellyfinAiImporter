import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { z } from "zod";

const aliasSchema = z.object({
  "sort-name": z.string(),
  "type-id": z.string(),
  name: z.string(),
  locale: z.string().optional(),
  type: z.string(),
  primary: z.boolean().optional(),
  "begin-date": z.string().nullable(),
  "end-date": z.string().nullable(),
});

const artistSchema = z.object({
  id: z.string(),
  name: z.string(),
  "sort-name": z.string(),
  disambiguation: z.string().optional(),
  aliases: z.array(aliasSchema).optional(),
});

const artistCreditSchema = z.object({
  name: z.string(),
  artist: artistSchema,
});

const trackSchema = z.object({
  id: z.string(),
  number: z.string(),
  title: z.string(),
  length: z.number().optional(),
});

const mediaSchema = z.object({
  id: z.string(),
  position: z.number(),
  format: z.string().optional(),
  track: z.array(trackSchema).optional(),
  "track-count": z.number(),
  "track-offset": z.number(),
});

const areaSchema = z.object({
  id: z.string(),
  name: z.string(),
  "sort-name": z.string(),
  "iso-3166-1-codes": z.array(z.string()).optional(),
});

const releaseEventSchema = z.object({
  date: z.string(),
  area: areaSchema,
});

const releaseGroupSchema = z.object({
  id: z.string(),
  "type-id": z.string().optional(),
  "primary-type-id": z.string().optional(),
  title: z.string(),
  "primary-type": z.string().optional(),
  "secondary-types": z.array(z.string()).optional(),
  "secondary-type-ids": z.array(z.string()).optional(),
});

const releaseSchema = z.object({
  id: z.string(),
  "status-id": z.string().optional(),
  "artist-credit-id": z.string(),
  count: z.number(),
  title: z.string(),
  status: z.string().optional(),
  "artist-credit": z.array(artistCreditSchema),
  "release-group": releaseGroupSchema,
  date: z.string().optional(),
  country: z.string().optional(),
  "release-events": z.array(releaseEventSchema).optional(),
  "track-count": z.number(),
  media: z.array(mediaSchema).optional(),
});

const recordingSchema = z.object({
  id: z.string(),
  score: z.number(),
  "artist-credit-id": z.string(),
  title: z.string(),
  length: z.number().optional(),
  disambiguation: z.string().optional(),
  video: z.boolean().nullable(),
  "artist-credit": z.array(artistCreditSchema),
  "first-release-date": z.string().optional(),
  releases: z.array(releaseSchema).optional(),
});

const musicBrainzSearchResponseSchema = z.object({
  created: z.string(),
  count: z.number(),
  offset: z.number(),
  recordings: z.array(recordingSchema),
});

export type MusicBrainzSearchResponse = z.infer<typeof musicBrainzSearchResponseSchema>;
export type Recording = z.infer<typeof recordingSchema>;
export type ArtistCredit = z.infer<typeof artistCreditSchema>;
export type Artist = z.infer<typeof artistSchema>;
export type Alias = z.infer<typeof aliasSchema>;
export type Release = z.infer<typeof releaseSchema>;
export type ReleaseGroup = z.infer<typeof releaseGroupSchema>;
export type ReleaseEvent = z.infer<typeof releaseEventSchema>;
export type Area = z.infer<typeof areaSchema>;
export type Media = z.infer<typeof mediaSchema>;
export type Track = z.infer<typeof trackSchema>;

export const musicBrainzKeys = {
  search: (artist?: string, track?: string, album?: string, limit?: number) => [
    "musicbrainz",
    "search",
    { artist, track, album, limit },
  ],
};

interface SearchMusicBrainzParams {
  artist?: string;
  track?: string;
  album?: string;
  limit?: number;
}

export const useSearchMusicBrainzMutation = () => {
  return useMutation({
    mutationFn: async ({ artist, track, album, limit = 25 }: SearchMusicBrainzParams) => {
      const { data } = await axios.get(
        "/api/musicbrainz/search/db",
        {
          params: { artist, track, album, limit },
        }
      );
      return musicBrainzSearchResponseSchema.parse(data);
    },
  });
};
