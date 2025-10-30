package musicbrainz

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
)

const (
	musicBrainzBaseURL = "http://server.alexmickelson.guru:5000/ws/2"
	postgrestBaseURL   = "http://server.alexmickelson.guru:5003"
	userAgent          = "JellyfinAiImporter/1.0.0 ( https://github.com/alexmickelson/jellyfinAiImporter )"
	rateLimitDelay     = 1
)

// const (
// 	musicBrainzBaseURL = "https://musicbrainz.org/ws/2"
// 	userAgent          = "JellyfinAiImporter/1.0.0 ( https://github.com/alexmickelson/jellyfinAiImporter )"
// 	rateLimitDelay     = 1000
// )

// var lastRequestTime time.Time

func getResponse[T any](resp *http.Response) (*T, error) {
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("status %d: %s", resp.StatusCode, string(body))
	}

	var result T
	if err := json.Unmarshal(body, &result); err != nil {
		return nil, err
	}

	return &result, nil
}

func SearchMusicBrainz(artist, track, album string, limit int) (*MusicBrainzSearchResponse, error) {
	query := buildSearchQuery(artist, track, album)
	searchURL := fmt.Sprintf("%s/recording?query=%s&fmt=json&limit=%d&direct=1",
		musicBrainzBaseURL,
		url.QueryEscape(query),
		limit,
	)

	println("MusicBrainz Search URL:", searchURL)
	resp, err := http.Get(searchURL)
	if err != nil {
		return nil, err
	}

	return getResponse[MusicBrainzSearchResponse](resp)
}

func buildSearchQuery(artist, track, album string) string {
	var queryParts []string

	if artist != "" {
		queryParts = append(queryParts, fmt.Sprintf("artist:%s", artist))
	}
	if track != "" {
		queryParts = append(queryParts, fmt.Sprintf("recording:%s", track))
	}
	if album != "" {
		queryParts = append(queryParts, fmt.Sprintf("release:%s", album))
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

func SearchMusicBrainzDb(artist, track, album string, limit int) (*MusicBrainzSearchResponse, error) {
	baseURL := fmt.Sprintf("%s/recording", postgrestBaseURL)

	params := url.Values{}

	if artist != "" {
		params.Add("artist_credit.name", fmt.Sprintf("ilike.*%s*", artist))
	}
	if track != "" {
		params.Add("name", fmt.Sprintf("ilike.*%s*", track))
	}
	if album != "" {
		params.Add("release.name", fmt.Sprintf("ilike.*%s*", album))
	}

	params.Add("limit", fmt.Sprintf("%d", limit))
	params.Add("select", "*,artist_credit(*),release(*)")

	searchURL := fmt.Sprintf("%s?%s", baseURL, params.Encode())

	println("PostgREST Search URL:", searchURL)

	resp, err := http.Get(searchURL)
	if err != nil {
		return nil, err
	}

	dbRecordings, err := getResponse[[]Recording](resp)
	if err != nil {
		return nil, err
	}

	searchResponse := &MusicBrainzSearchResponse{
		Count:      len(*dbRecordings),
		Offset:     0,
		Recordings: *dbRecordings,
	}

	return searchResponse, nil
}

// func enforceRateLimit() {
// 	elapsed := time.Since(lastRequestTime)
// 	if elapsed < rateLimitDelay {
// 		time.Sleep(rateLimitDelay - elapsed)
// 	}
// 	lastRequestTime = time.Now()
// }
