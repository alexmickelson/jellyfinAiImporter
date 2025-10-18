package handlers

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"time"

	"github.com/alexmickelson/jellyfinAiImporter/models"
	"github.com/gin-gonic/gin"
)

const (
	musicBrainzBaseURL = "https://musicbrainz.org/ws/2"
	userAgent          = "JellyfinAiImporter/1.0.0 ( https://github.com/alexmickelson/jellyfinAiImporter )"
	rateLimitDelay     = time.Second
)

var lastRequestTime time.Time

func SearchMusicBrainz(c *gin.Context) {
	artist := c.Query("artist")
	recording := c.Query("recording")
	limit := c.DefaultQuery("limit", "25")

	if artist == "" && recording == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "At least one of 'artist' or 'recording' query parameter is required",
		})
		return
	}

	query := buildSearchQuery(artist, recording)
	searchURL := fmt.Sprintf("%s/recording?query=%s&fmt=json&limit=%s",
		musicBrainzBaseURL,
		url.QueryEscape(query),
		limit,
	)

	enforceRateLimit()

	req, err := http.NewRequest("GET", searchURL, nil)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to create request",
			"details": err.Error(),
		})
		return
	}

	req.Header.Set("User-Agent", userAgent)

	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to query MusicBrainz",
			"details": err.Error(),
		})
		return
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		c.JSON(resp.StatusCode, gin.H{
			"error":   "MusicBrainz API error",
			"status":  resp.StatusCode,
			"details": string(body),
		})
		return
	}

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to read response body",
			"details": err.Error(),
		})
		return
	}

	var searchResponse models.MusicBrainzSearchResponse
	if err := json.Unmarshal(body, &searchResponse); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to parse MusicBrainz response",
			"details": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, searchResponse)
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
