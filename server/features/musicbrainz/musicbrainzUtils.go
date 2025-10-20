package musicbrainz

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"time"
)

// const (
//
//	musicBrainzBaseURL = "http://server.alexmickelson.guru:5000/ws/2"
//	userAgent          = "JellyfinAiImporter/1.0.0 ( https://github.com/alexmickelson/jellyfinAiImporter )"
//	rateLimitDelay     = 1000
//
// )
const (
	musicBrainzBaseURL = "https://musicbrainz.org/ws/2"
	userAgent          = "JellyfinAiImporter/1.0.0 ( https://github.com/alexmickelson/jellyfinAiImporter )"
	rateLimitDelay     = 1000
)

var lastRequestTime time.Time

func SearchMusicBrainz(artist, recording string, limit int) (*MusicBrainzSearchResponse, error) {
	query := buildSearchQuery(artist, recording)
	searchURL := fmt.Sprintf("%s/recording?query=%s&fmt=json&limit=%d",
		musicBrainzBaseURL,
		url.QueryEscape(query),
		limit,
	)

	enforceRateLimit()

	req, err := http.NewRequest("GET", searchURL, nil)
	if err != nil {
		return nil, fmt.Errorf("failed to create request: %w", err)
	}

	req.Header.Set("User-Agent", userAgent)

	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("failed to query MusicBrainz: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("MusicBrainz API error (status %d): %s", resp.StatusCode, string(body))
	}

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("failed to read response body: %w", err)
	}

	var searchResponse MusicBrainzSearchResponse
	if err := json.Unmarshal(body, &searchResponse); err != nil {
		return nil, fmt.Errorf("failed to parse MusicBrainz response: %w", err)
	}

	return &searchResponse, nil
}

func buildSearchQuery(artist, recording string) string {
	var queryParts []string

	if artist != "" {
		queryParts = append(queryParts, fmt.Sprintf("artist:%s", artist))
	}
	if recording != "" {
		queryParts = append(queryParts, fmt.Sprintf("recording:%s", recording))
	}

	query := ""
	for i, part := range queryParts {
		if i > 0 {
			query += " AND "
		}
		query += part
	}

	return query
}

func enforceRateLimit() {
	elapsed := time.Since(lastRequestTime)
	if elapsed < rateLimitDelay {
		time.Sleep(rateLimitDelay - elapsed)
	}
	lastRequestTime = time.Now()
}
