import type { MusicBrainzSearchResponse } from "./musicBrainzHooks";

interface MusicBrainzSearchResultsProps {
  searchResults: MusicBrainzSearchResponse;
}

export const MusicBrainzSearchResults = ({
  searchResults,
}: MusicBrainzSearchResultsProps) => {
  return (
    <div className="mt-4">
      <h4 className="text-sm font-semibold mb-2">
        Results ({searchResults.count} found)
      </h4>
      <div className="flex flex-col gap-2 max-h-80 overflow-y-auto">
        {searchResults.recordings.map((recording) => (
          <div
            key={recording.id}
            className="border rounded p-3 hover:bg-gray-50 transition-colors text-sm"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h5 className="font-semibold">{recording.title}</h5>
                <p className="text-gray-600 text-xs">
                  {recording["artist-credit"]
                    .map((ac) => ac.name)
                    .join(", ")}
                </p>
                {recording.length && (
                  <p className="text-xs text-gray-500">
                    Duration: {Math.floor(recording.length / 60000)}:
                    {String(Math.floor((recording.length % 60000) / 1000)).padStart(2, "0")}
                  </p>
                )}
                {recording["first-release-date"] && (
                  <p className="text-xs text-gray-500">
                    First Release: {recording["first-release-date"]}
                  </p>
                )}
              </div>
              <div className="text-xs text-gray-500 ml-2">
                Score: {recording.score}%
              </div>
            </div>
            {recording.releases && recording.releases.length > 0 && (
              <div className="mt-2 pl-3 border-l-2 border-gray-200">
                <p className="text-xs font-medium text-gray-700">Releases:</p>
                {recording.releases.slice(0, 2).map((release) => (
                  <div key={release.id} className="text-xs text-gray-600">
                    {release.title}
                    {release.date && ` (${release.date})`}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
