import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface MusicBrainzSearchResponse {
  created: string;
  count: number;
  offset: number;
  recordings: Recording[];
}

export interface Recording {
  id: string;
  score: number;
  "artist-credit-id": string;
  title: string;
  length?: number;
  disambiguation?: string;
  video: boolean | null;
  "artist-credit": ArtistCredit[];
  "first-release-date"?: string;
  releases?: Release[];
}

export interface ArtistCredit {
  name: string;
  artist: Artist;
}

export interface Artist {
  id: string;
  name: string;
  "sort-name": string;
  disambiguation?: string;
  aliases?: Alias[];
}

export interface Alias {
  "sort-name": string;
  "type-id": string;
  name: string;
  locale?: string;
  type: string;
  primary?: boolean;
  "begin-date": string | null;
  "end-date": string | null;
}

export interface Release {
  id: string;
  "status-id"?: string;
  "artist-credit-id": string;
  count: number;
  title: string;
  status?: string;
  "artist-credit": ArtistCredit[];
  "release-group": ReleaseGroup;
  date?: string;
  country?: string;
  "release-events"?: ReleaseEvent[];
  "track-count": number;
  media?: Media[];
}

export interface ReleaseGroup {
  id: string;
  "type-id"?: string;
  "primary-type-id"?: string;
  title: string;
  "primary-type"?: string;
  "secondary-types"?: string[];
  "secondary-type-ids"?: string[];
}

export interface ReleaseEvent {
  date: string;
  area: Area;
}

export interface Area {
  id: string;
  name: string;
  "sort-name": string;
  "iso-3166-1-codes"?: string[];
}

export interface Media {
  id: string;
  position: number;
  format?: string;
  track?: Track[];
  "track-count": number;
  "track-offset": number;
}

export interface Track {
  id: string;
  number: string;
  title: string;
  length?: number;
}

export const musicBrainzKeys = {
  search: (artist?: string, recording?: string, limit?: number) => [
    "musicbrainz",
    "search",
    { artist, recording, limit },
  ],
};

interface SearchMusicBrainzParams {
  artist?: string;
  recording?: string;
  limit?: number;
}

export const useSearchMusicBrainz = ({
  artist,
  recording,
  limit = 25,
}: SearchMusicBrainzParams) => {
  return useQuery({
    queryKey: musicBrainzKeys.search(artist, recording, limit),
    queryFn: async () => {
      const { data } = await axios.get<MusicBrainzSearchResponse>(
        "/api/musicbrainz/search",
        {
          params: { artist, recording, limit },
        }
      );
      return data;
    },
    enabled: !!(artist || recording),
  });
};
