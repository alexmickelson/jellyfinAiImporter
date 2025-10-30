package musicbrainz

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func SearchMusicBrainzHandler(c *gin.Context) {
	artist := c.Query("artist")
	track := c.Query("track")
	album := c.Query("album")
	limitStr := c.DefaultQuery("limit", "25")

	if artist == "" && track == "" && album == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "At least one of 'artist', 'track', or 'album' query parameter is required",
		})
		return
	}

	limit, err := strconv.Atoi(limitStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Invalid limit parameter",
			"details": err.Error(),
		})
		return
	}

	searchResponse, err := SearchMusicBrainz(artist, track, album, limit)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to search MusicBrainz",
			"details": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, searchResponse)
}

func SearchMusicBrainzDbHandler(c *gin.Context) {
	artist := c.Query("artist")
	track := c.Query("track")
	album := c.Query("album")
	limitStr := c.DefaultQuery("limit", "25")

	if artist == "" && track == "" && album == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "At least one of 'artist', 'track', or 'album' query parameter is required",
		})
		return
	}

	limit, err := strconv.Atoi(limitStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Invalid limit parameter",
			"details": err.Error(),
		})
		return
	}

	searchResponse, err := SearchMusicBrainzDb(artist, track, album, limit)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to search MusicBrainz database",
			"details": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, searchResponse)
}
