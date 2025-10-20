import { useState } from "react";
import { useSearchMusicBrainz } from "./musicBrainzHooks";
import { MusicBrainzSearchForm } from "./MusicBrainzSearchForm";
import { MusicBrainzSearchResults } from "./MusicBrainzSearchResults";
import { AiRecommendationButton } from "./AiRecommendationButton";

interface ImportFileItemProps {
  filePath: string;
}

export const ImportFileItem = ({ filePath }: ImportFileItemProps) => {
  const { mutate: searchMusicBrainz, data: searchResults, isPending: isSearching } = useSearchMusicBrainz();
  const [artist, setArtist] = useState("");
  const [recording, setRecording] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const handleSearch = () => {
    searchMusicBrainz({ artist, recording });
  };

  const handleAiRecommendation = (aiArtist: string, aiRecording: string) => {
    setArtist(aiArtist);
    setRecording(aiRecording);
    // Optionally auto-search after setting the values
    searchMusicBrainz({ artist: aiArtist, recording: aiRecording });
  };

  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-2">
        <div className="font-mono text-sm break-all flex-1">{filePath}</div>
        <div className="flex gap-2">
          <AiRecommendationButton
            filePath={filePath}
            onRecommendation={handleAiRecommendation}
          />
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            {showSearch ? "Hide Search" : "Search"}
          </button>
        </div>
      </div>

      {showSearch && (
        <div className="mt-4 pt-4 border-t">
          <MusicBrainzSearchForm
            artist={artist}
            recording={recording}
            isSearching={isSearching}
            onArtistChange={setArtist}
            onRecordingChange={setRecording}
            onSearch={handleSearch}
          />

          {searchResults && (
            <MusicBrainzSearchResults searchResults={searchResults} />
          )}
        </div>
      )}
    </div>
  );
};
