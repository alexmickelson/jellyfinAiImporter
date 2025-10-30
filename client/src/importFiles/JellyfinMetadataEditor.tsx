import { useJellyfinMetadataQuery, useUpdateJellyfinMetadataMutation, type JellyfinMetadata } from "./importFileHooks";
import { useState, useEffect } from "react";

export const JellyfinMetadataEditor = ({ filePath }: { filePath: string }) => {
  const { data: metadata, isLoading } = useJellyfinMetadataQuery(filePath);
  const { mutate: updateMetadata, isPending: isUpdating } = useUpdateJellyfinMetadataMutation();
  
  const [formData, setFormData] = useState<JellyfinMetadata>({});
  const [showEditor, setShowEditor] = useState(false);

  useEffect(() => {
    if (metadata) {
      setFormData(metadata);
    }
  }, [metadata]);

  const handleSave = () => {
    updateMetadata({ filePath, metadata: formData });
  };

  if (isLoading) {
    return <div className="text-xs text-gray-400">Loading metadata...</div>;
  }

  return (
    <div className="mt-3 pt-3 border-t border-gray-700">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xs font-medium text-gray-400">Jellyfin Metadata</h3>
        <button
          onClick={() => setShowEditor(!showEditor)}
          className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
        >
          {showEditor ? "Hide" : "Edit Metadata"}
        </button>
      </div>

      {showEditor && (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">Artist</label>
              <input
                type="text"
                value={formData.artist || ""}
                onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">Album Artist</label>
              <input
                type="text"
                value={formData.albumArtist || ""}
                onChange={(e) => setFormData({ ...formData, albumArtist: e.target.value })}
                className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Album</label>
            <input
              type="text"
              value={formData.album || ""}
              onChange={(e) => setFormData({ ...formData, album: e.target.value })}
              className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Track</label>
            <input
              type="text"
              value={formData.track || ""}
              onChange={(e) => setFormData({ ...formData, track: e.target.value })}
              className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">Track #</label>
              <input
                type="number"
                value={formData.trackNumber || ""}
                onChange={(e) => setFormData({ ...formData, trackNumber: parseInt(e.target.value) || 0 })}
                className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">Disc #</label>
              <input
                type="number"
                value={formData.discNumber || ""}
                onChange={(e) => setFormData({ ...formData, discNumber: parseInt(e.target.value) || 0 })}
                className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">Year</label>
              <input
                type="number"
                value={formData.year || ""}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) || 0 })}
                className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Genre (comma-separated)</label>
            <input
              type="text"
              value={formData.genre?.join(", ") || ""}
              onChange={(e) => setFormData({ ...formData, genre: e.target.value.split(",").map(g => g.trim()).filter(g => g) })}
              className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <div className="pt-2 border-t border-gray-600">
            <h4 className="text-xs font-medium text-gray-400 mb-2">MusicBrainz IDs</h4>
            <div className="space-y-2">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Track ID</label>
                <input
                  type="text"
                  value={formData.musicBrainzTrackId || ""}
                  onChange={(e) => setFormData({ ...formData, musicBrainzTrackId: e.target.value })}
                  className="w-full px-2 py-1 text-xs border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Release ID</label>
                <input
                  type="text"
                  value={formData.musicBrainzReleaseId || ""}
                  onChange={(e) => setFormData({ ...formData, musicBrainzReleaseId: e.target.value })}
                  className="w-full px-2 py-1 text-xs border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Album ID</label>
                <input
                  type="text"
                  value={formData.musicBrainzAlbumId || ""}
                  onChange={(e) => setFormData({ ...formData, musicBrainzAlbumId: e.target.value })}
                  className="w-full px-2 py-1 text-xs border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Artist ID</label>
                <input
                  type="text"
                  value={formData.musicBrainzArtistId || ""}
                  onChange={(e) => setFormData({ ...formData, musicBrainzArtistId: e.target.value })}
                  className="w-full px-2 py-1 text-xs border border-gray-600 rounded bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 font-mono"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={isUpdating}
            className="w-full bg-green-600 text-white px-3 py-1.5 text-sm rounded hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            {isUpdating ? "Saving..." : "Save Metadata"}
          </button>
        </div>
      )}
    </div>
  );
};
