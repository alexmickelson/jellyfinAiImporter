package musicbrainz

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func SearchMusicBrainzHandler(c *gin.Context) {
	artist := c.Query("artist")
	recording := c.Query("recording")
	limitStr := c.DefaultQuery("limit", "25")

	if artist == "" && recording == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "At least one of 'artist' or 'recording' query parameter is required",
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

	searchResponse, err := SearchMusicBrainz(artist, recording, limit)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to search MusicBrainz",
			"details": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, searchResponse)
}
