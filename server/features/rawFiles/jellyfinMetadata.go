package rawfiles

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

type JellyfinMetadata struct {
	Artist               string   `json:"artist,omitempty"`
	Album                string   `json:"album,omitempty"`
	Track                string   `json:"track,omitempty"`
	TrackNumber          int      `json:"trackNumber,omitempty"`
	Year                 int      `json:"year,omitempty"`
	Genre                []string `json:"genre,omitempty"`
	AlbumArtist          string   `json:"albumArtist,omitempty"`
	DiscNumber           int      `json:"discNumber,omitempty"`
	MusicBrainzTrackID   string   `json:"musicBrainzTrackId,omitempty"`
	MusicBrainzAlbumID   string   `json:"musicBrainzAlbumId,omitempty"`
	MusicBrainzArtistID  string   `json:"musicBrainzArtistId,omitempty"`
	MusicBrainzReleaseID string   `json:"musicBrainzReleaseId,omitempty"`
}

func getMetadataFilePath(audioFilePath string) string {
	dir := filepath.Dir(audioFilePath)
	base := filepath.Base(audioFilePath)
	ext := filepath.Ext(base)
	nameWithoutExt := strings.TrimSuffix(base, ext)
	return filepath.Join(dir, nameWithoutExt+".jellyfinfile.json")
}

func ReadJellyfinMetadata(audioFilePath string) (*JellyfinMetadata, error) {
	metadataPath := getMetadataFilePath(audioFilePath)

	data, err := os.ReadFile(metadataPath)
	if os.IsNotExist(err) {
		return &JellyfinMetadata{}, nil
	}
	if err != nil {
		return nil, fmt.Errorf("failed to read metadata file: %w", err)
	}

	var metadata JellyfinMetadata
	if err := json.Unmarshal(data, &metadata); err != nil {
		return nil, fmt.Errorf("failed to parse metadata file: %w", err)
	}

	return &metadata, nil
}

func WriteJellyfinMetadata(audioFilePath string, metadata *JellyfinMetadata) error {
	metadataPath := getMetadataFilePath(audioFilePath)

	data, err := json.MarshalIndent(metadata, "", "  ")
	if err != nil {
		return fmt.Errorf("failed to marshal metadata: %w", err)
	}

	if err := os.WriteFile(metadataPath, data, 0644); err != nil {
		return fmt.Errorf("failed to write metadata file: %w", err)
	}

	return nil
}
