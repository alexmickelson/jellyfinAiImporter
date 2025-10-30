import type { Recording } from "./musicBrainzHooks";

export const MusicBrainzResultItem = ({ recording }: { recording: Recording }) => {
  console.log("recording", recording);
  const firstRelease = recording.releases?.[0];
  const coverArtUrl = firstRelease ? `https://coverartarchive.org/release/${firstRelease.id}/front-250` : null;
  const recordingUrl = `https://musicbrainz.org/recording/${recording.id}`;
  
  return (
    <div className="border border-gray-700 rounded bg-gray-800/50 p-2.5 hover:bg-gray-800 transition-colors text-sm">
      <div className="flex gap-3">
        {coverArtUrl && (
          <div className="flex-shrink-0">
            <img 
              src={coverArtUrl} 
              alt="Album art" 
              className="w-16 h-16 rounded object-cover bg-gray-700"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-xs text-gray-500 font-medium">Title:</span>
                <h5 className="font-semibold text-gray-100">{recording.title}</h5>
                <a 
                  href={recordingUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 text-xs"
                  title="View on MusicBrainz"
                >
                  ↗
                </a>
              </div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-xs text-gray-500 font-medium">Artist:</span>
                <p className="text-gray-300 text-xs">
                  {recording["artist-credit"]
                    .map((ac) => ac.name)
                    .join(", ")}
                </p>
              </div>
              <div className="flex gap-3 text-xs text-gray-500">
                {recording.length && (
                  <span>
                    {Math.floor(recording.length / 60000)}:
                    {String(Math.floor((recording.length % 60000) / 1000)).padStart(2, "0")}
                  </span>
                )}
                {recording["first-release-date"] && (
                  <span>{recording["first-release-date"]}</span>
                )}
              </div>
            </div>
            <div className="text-xs text-gray-500 whitespace-nowrap">
              {recording.score}%
            </div>
          </div>
          {recording.releases && recording.releases.length > 0 && (
            <div className="mt-2 pl-2 border-l border-gray-700">
              <span className="text-xs font-medium text-gray-500">Album:</span>
              {recording.releases.slice(0, 2).map((release) => (
                <div key={release.id} className="text-xs text-gray-400 flex items-center gap-1">
                  {release.title}
                  {release.date && <span className="text-gray-500"> ({release.date})</span>}
                  <a 
                    href={`https://musicbrainz.org/release/${release.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300"
                    title="View release on MusicBrainz"
                  >
                    ↗
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
