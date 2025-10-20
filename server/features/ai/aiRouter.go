package ai

import (
	"bytes"
	"encoding/json"
	"net/http"

	"github.com/gin-gonic/gin"
)

const aiBaseUrl string = "http://openwebui.beefalo-newton.ts.net:9292/v1"

func callOpenAIEndpoint(request ChatCompletionRequest) (*ChatCompletionResponse, error) {
	requestJSON, _ := json.MarshalIndent(request, "", "  ")
	println("request", string(requestJSON))
	requestBody, err := json.Marshal(request)
	if err != nil {
		return nil, err
	}

	endpoint := aiBaseUrl + "/chat/completions"
	resp, err := http.Post(endpoint, "application/json", bytes.NewBuffer(requestBody))
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	var chatResponse ChatCompletionResponse
	if err := json.NewDecoder(resp.Body).Decode(&chatResponse); err != nil {
		return nil, err
	}

	responseJSON, _ := json.MarshalIndent(chatResponse, "", "  ")
	println("response", string(responseJSON))

	return &chatResponse, nil
}

func ProxyChatCompletion(c *gin.Context) {
	var request ChatCompletionRequest

	if err := c.ShouldBindJSON(&request); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Invalid request body",
			"details": err.Error(),
		})
		return
	}

	chatResponse, err := callOpenAIEndpoint(request)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to get completion from OpenAI",
			"details": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, chatResponse)
}
