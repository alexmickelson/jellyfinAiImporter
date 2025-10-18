package handlers

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

const importsDir = "/imports"

// ListImportFiles returns all files in the /imports directory with their full paths
func ListImportFiles(c *gin.Context) {
	var files []string

	// Walk through the /imports directory recursively
	err := filepath.Walk(importsDir, func(path string, info os.FileInfo, err error) error {
		if err != nil {
			return err
		}
		// Only include files, not directories
		if !info.IsDir() {
			files = append(files, path)
		}
		return nil
	})

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to read imports directory",
			"details": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"files": files,
		"count": len(files),
	})
}

// GetImportFile returns a file by path from the /imports directory
func GetImportFile(c *gin.Context) {
	// Get the file path from query parameter
	requestedPath := c.Query("path")
	if requestedPath == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Missing 'path' query parameter",
		})
		return
	}

	// Security: Ensure the path is within the /imports directory
	// Clean the path to prevent directory traversal attacks
	cleanPath := filepath.Clean(requestedPath)

	// Ensure the path starts with /imports
	if !strings.HasPrefix(cleanPath, importsDir) {
		c.JSON(http.StatusForbidden, gin.H{
			"error": "Access denied: path must be within /imports directory",
		})
		return
	}

	// Check if file exists and is not a directory
	fileInfo, err := os.Stat(cleanPath)
	if err != nil {
		if os.IsNotExist(err) {
			c.JSON(http.StatusNotFound, gin.H{
				"error": "File not found",
				"path":  cleanPath,
			})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to access file",
			"details": err.Error(),
		})
		return
	}

	if fileInfo.IsDir() {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Path is a directory, not a file",
		})
		return
	}

	// Open and read the file
	file, err := os.Open(cleanPath)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to open file",
			"details": err.Error(),
		})
		return
	}
	defer file.Close()

	// Set appropriate headers
	c.Header("Content-Disposition", "attachment; filename="+filepath.Base(cleanPath))
	c.Header("Content-Type", "application/octet-stream")

	// Stream the file content
	_, err = io.Copy(c.Writer, file)
	if err != nil {
		// Can't send JSON error here as headers are already sent
		c.Status(http.StatusInternalServerError)
		return
	}
}
