export const MusicBrainzSearchForm = ({
  artist,
  track,
  album,
  isSearching,
  onArtistChange,
  onTrackChange,
  onAlbumChange,
  onSearch,
}: {
  artist: string;
  track: string;
  album: string;
  isSearching: boolean;
  onArtistChange: (value: string) => void;
  onTrackChange: (value: string) => void;
  onAlbumChange: (value: string) => void;
  onSearch: () => void;
}) => {
  return (
    <div>
      <h3 className="text-xs font-medium text-gray-400 mb-2">
        MusicBrainz Search
      </h3>
      <form
        className="flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch();
        }}
      >
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">
            Artist
          </label>
          <input
            type="text"
            value={artist}
            onChange={(e) => onArtistChange(e.target.value)}
            placeholder="Enter artist name"
            className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">
            Track
          </label>
          <input
            type="text"
            value={track}
            onChange={(e) => onTrackChange(e.target.value)}
            placeholder="Enter track name"
            className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">
            Album
          </label>
          <input
            type="text"
            value={album}
            onChange={(e) => onAlbumChange(e.target.value)}
            placeholder="Enter album name"
            className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <button
          disabled={isSearching}
          className="bg-blue-600 text-white px-3 py-1.5 text-sm rounded hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
        >
          {isSearching ? "Searching..." : "Search"}
        </button>
      </form>
    </div>
  );
};
