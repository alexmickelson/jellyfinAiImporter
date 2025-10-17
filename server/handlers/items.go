package handlers

import (
	"net/http"
	"time"

	"github.com/alexmickelson/jellyfinAiImporter/models"
	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

// In-memory storage for demo purposes
var items = make(map[string]models.Item)

// GetItems returns all items
func GetItems(c *gin.Context) {
	itemList := make([]models.Item, 0, len(items))
	for _, item := range items {
		itemList = append(itemList, item)
	}
	c.JSON(http.StatusOK, itemList)
}

// GetItem returns a single item by ID
func GetItem(c *gin.Context) {
	id := c.Param("id")
	
	item, exists := items[id]
	if !exists {
		c.JSON(http.StatusNotFound, gin.H{"error": "Item not found"})
		return
	}
	
	c.JSON(http.StatusOK, item)
}

// CreateItem creates a new item
func CreateItem(c *gin.Context) {
	var item models.Item
	
	if err := c.ShouldBindJSON(&item); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	item.ID = uuid.New().String()
	item.CreatedAt = time.Now()
	item.UpdatedAt = time.Now()
	
	items[item.ID] = item
	
	c.JSON(http.StatusCreated, item)
}

// UpdateItem updates an existing item
func UpdateItem(c *gin.Context) {
	id := c.Param("id")
	
	existingItem, exists := items[id]
	if !exists {
		c.JSON(http.StatusNotFound, gin.H{"error": "Item not found"})
		return
	}
	
	var updatedItem models.Item
	if err := c.ShouldBindJSON(&updatedItem); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	
	updatedItem.ID = existingItem.ID
	updatedItem.CreatedAt = existingItem.CreatedAt
	updatedItem.UpdatedAt = time.Now()
	
	items[id] = updatedItem
	
	c.JSON(http.StatusOK, updatedItem)
}

// DeleteItem deletes an item by ID
func DeleteItem(c *gin.Context) {
	id := c.Param("id")
	
	if _, exists := items[id]; !exists {
		c.JSON(http.StatusNotFound, gin.H{"error": "Item not found"})
		return
	}
	
	delete(items, id)
	
	c.JSON(http.StatusOK, gin.H{"message": "Item deleted successfully"})
}
