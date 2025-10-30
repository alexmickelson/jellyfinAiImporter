import type { MusicBrainzSearchResponse } from "./musicBrainzHooks";
import { MusicBrainzResultItem } from "./MusicBrainzResultItem";

export const MusicBrainzSearchResults = ({
  searchResults,
}: {
  searchResults: MusicBrainzSearchResponse;
}) => {
  return (
    <div className="mt-3">
      <h4 className="text-xs font-medium text-gray-400 mb-2">
        {searchResults.count} results found
      </h4>
      <div className="flex flex-col gap-2 max-h-80 overflow-y-auto">
        {searchResults.recordings.map((recording) => (
          <MusicBrainzResultItem key={recording.id} recording={recording} />
        ))}
      </div>
    </div>
  );
};
