import { useState } from "react";
import { useSearchMusicBrainzMutation } from "./musicbrainz/musicBrainzHooks";
import { MusicBrainzSearchForm } from "./musicbrainz/MusicBrainzSearchForm";
import { MusicBrainzSearchResults } from "./musicbrainz/MusicBrainzSearchResults";
import { AiRecommendationButton } from "./AiRecommendationButton";
import { PlayItem } from "./PlayItem";
import { JellyfinMetadataEditor } from "./JellyfinMetadataEditor";

interface ImportFileItemProps {
  filePath: string;
}

export const ImportFileItem = ({ filePath }: ImportFileItemProps) => {
  const { mutate: searchMusicBrainz, data: searchResults, isPending: isSearching } = useSearchMusicBrainzMutation();
  const [artist, setArtist] = useState("");
  const [track, setTrack] = useState("");
  const [album, setAlbum] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const handleSearch = () => {
    searchMusicBrainz({ artist, track, album });
  };

  const handleAiRecommendation = (aiArtist: string, aiTrack: string) => {
    setArtist(aiArtist);
    setTrack(aiTrack);
    searchMusicBrainz({ artist: aiArtist, track: aiTrack, album });
  };

  return (
    <div className="border border-gray-700 rounded bg-gray-800/30 p-3 hover:bg-gray-800/50 transition-colors">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="font-mono text-xs text-gray-300 break-all flex-1">{filePath}</div>
          <div className="flex gap-2 ml-3 flex-shrink-0">
            <AiRecommendationButton
              filePath={filePath}
              onRecommendation={handleAiRecommendation}
            />
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              {showSearch ? "Hide" : "Search"}
            </button>
          </div>
        </div>
        <PlayItem filePath={filePath} />
      </div>

      {showSearch && (
        <div className="mt-3 pt-3 border-t border-gray-700">
          <MusicBrainzSearchForm
            artist={artist}
            track={track}
            album={album}
            isSearching={isSearching}
            onArtistChange={setArtist}
            onTrackChange={setTrack}
            onAlbumChange={setAlbum}
            onSearch={handleSearch}
          />

          {searchResults && (
            <MusicBrainzSearchResults searchResults={searchResults} />
          )}
        </div>
      )}

      <JellyfinMetadataEditor filePath={filePath} />
    </div>
  );
};
