package main

import (
	"log"
	"net/http"
	"os"

	"github.com/alexmickelson/jellyfinAiImporter/features/ai"
	"github.com/alexmickelson/jellyfinAiImporter/features/musicbrainz"
	rawfiles "github.com/alexmickelson/jellyfinAiImporter/features/rawFiles"
	"github.com/gin-gonic/gin"
)

// healthCheck returns the health status of the API
func healthCheck(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"status":  "healthy",
		"message": "API is running",
	})
}

func main() {
	router := gin.Default()

	api := router.Group("/api")
	{
		api.GET("/health", healthCheck)
		api.GET("/imports", rawfiles.ListImportFiles)
		api.GET("/imports/file", rawfiles.GetImportFile)
		api.GET("/imports/metadata", rawfiles.GetJellyfinMetadata)
		api.PUT("/imports/metadata", rawfiles.UpdateJellyfinMetadata)
		api.GET("/musicbrainz/search", musicbrainz.SearchMusicBrainzHandler)
		api.GET("/musicbrainz/search/db", musicbrainz.SearchMusicBrainzDbHandler)
		api.POST("/ai/chat/completions", ai.ProxyChatCompletion)
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	if err := router.Run(":" + port); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
