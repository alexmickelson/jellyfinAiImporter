package rawfiles

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

const importsDir = "/imports"

func jsonError(c *gin.Context, status int, message string, err error) {
	response := gin.H{"error": message}
	if err != nil {
		response["details"] = err.Error()
	}
	c.JSON(status, response)
}

func checkForFileSystemErrors(c *gin.Context, cleanPath string) (os.FileInfo, bool) {
	fileInfo, err := os.Stat(cleanPath)
	if os.IsNotExist(err) {
		jsonError(c, http.StatusNotFound, "File not found", nil)
		return nil, false
	}
	if err != nil {
		jsonError(c, http.StatusInternalServerError, "Failed to access file", err)
		return nil, false
	}

	if fileInfo.IsDir() {
		jsonError(c, http.StatusBadRequest, "Path is a directory, not a file", nil)
		return nil, false
	}

	return fileInfo, true
}

func ListImportFiles(c *gin.Context) {
	var files []string

	err := filepath.Walk(importsDir, func(path string, info os.FileInfo, err error) error {
		if err != nil {
			return err
		}
		if !info.IsDir() && !strings.HasSuffix(path, ".jellyfinfile.json") {
			files = append(files, path)
		}
		return nil
	})

	if err != nil {
		jsonError(c, http.StatusInternalServerError, "Failed to read imports directory", err)
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"files": files,
	})
}

func GetImportFile(c *gin.Context) {
	requestedPath := c.Query("path")
	if requestedPath == "" {
		jsonError(c, http.StatusBadRequest, "Missing 'path' query parameter", nil)
		return
	}

	cleanPath := filepath.Clean(requestedPath)

	if !strings.HasPrefix(cleanPath, importsDir) {
		jsonError(c, http.StatusForbidden, "Access denied: path must be within /imports directory", nil)
		return
	}

	_, ok := checkForFileSystemErrors(c, cleanPath)
	if !ok {
		return
	}

	file, err := os.Open(cleanPath)
	if err != nil {
		jsonError(c, http.StatusInternalServerError, "Failed to open file", err)
		return
	}
	defer file.Close()

	c.Header("Content-Disposition", "attachment; filename="+filepath.Base(cleanPath))
	c.Header("Content-Type", "application/octet-stream")

	_, err = io.Copy(c.Writer, file)
	if err != nil {
		c.Status(http.StatusInternalServerError)
		return
	}
}

func GetJellyfinMetadata(c *gin.Context) {
	requestedPath := c.Query("path")
	if requestedPath == "" {
		jsonError(c, http.StatusBadRequest, "Missing 'path' query parameter", nil)
		return
	}

	cleanPath := filepath.Clean(requestedPath)

	if !strings.HasPrefix(cleanPath, importsDir) {
		jsonError(c, http.StatusForbidden, "Access denied: path must be within /imports directory", nil)
		return
	}

	metadata, err := ReadJellyfinMetadata(cleanPath)
	if err != nil {
		jsonError(c, http.StatusInternalServerError, "Failed to read metadata", err)
		return
	}

	c.JSON(http.StatusOK, metadata)
}

func UpdateJellyfinMetadata(c *gin.Context) {
	requestedPath := c.Query("path")
	if requestedPath == "" {
		jsonError(c, http.StatusBadRequest, "Missing 'path' query parameter", nil)
		return
	}

	cleanPath := filepath.Clean(requestedPath)

	if !strings.HasPrefix(cleanPath, importsDir) {
		jsonError(c, http.StatusForbidden, "Access denied: path must be within /imports directory", nil)
		return
	}

	var metadata JellyfinMetadata
	if err := c.ShouldBindJSON(&metadata); err != nil {
		jsonError(c, http.StatusBadRequest, "Invalid JSON payload", err)
		return
	}

	if err := WriteJellyfinMetadata(cleanPath, &metadata); err != nil {
		jsonError(c, http.StatusInternalServerError, "Failed to write metadata", err)
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message":  "Metadata updated successfully",
		"metadata": metadata,
	})
}
