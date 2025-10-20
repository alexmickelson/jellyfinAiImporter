export const MusicBrainzSearchForm = ({
  artist,
  recording,
  isSearching,
  onArtistChange,
  onRecordingChange,
  onSearch,
}: {
  artist: string;
  recording: string;
  isSearching: boolean;
  onArtistChange: (value: string) => void;
  onRecordingChange: (value: string) => void;
  onSearch: () => void;
}) => {
  return (
    <div>
      <h3 className="text-sm font-semibold mb-3">MusicBrainz Search</h3>
      <div className="flex flex-col gap-2">
        <div>
          <label className="block text-xs font-medium mb-1">Artist</label>
          <input
            type="text"
            value={artist}
            onChange={(e) => onArtistChange(e.target.value)}
            placeholder="Enter artist name"
            className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Recording</label>
          <input
            type="text"
            value={recording}
            onChange={(e) => onRecordingChange(e.target.value)}
            placeholder="Enter song/recording name"
            className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          onClick={onSearch}
          disabled={isSearching}
          className="bg-blue-600 text-white px-3 py-2 text-sm rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isSearching ? "Searching..." : "Search"}
        </button>
      </div>
    </div>
  );
};
