# Jellyfin AI Importer - Backend API

A REST API built with Go and Gin framework.

## API Endpoints

### Health Check
- `GET /api/health` - Check if the API is running

### Items
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get a specific item by ID
- `POST /api/items` - Create a new item
- `PUT /api/items/:id` - Update an existing item
- `DELETE /api/items/:id` - Delete an item

## Running Locally

```bash
go mod download
go run .
```

The server will start on port 8080 by default, or the port specified in the `PORT` environment variable.

## Example Usage

### Create an item
```bash
curl -X POST http://localhost:8080/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Item","description":"A test item"}'
```

### Get all items
```bash
curl http://localhost:8080/api/items
```

### Get a specific item
```bash
curl http://localhost:8080/api/items/{id}
```

### Update an item
```bash
curl -X PUT http://localhost:8080/api/items/{id} \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Item","description":"Updated description"}'
```

### Delete an item
```bash
curl -X DELETE http://localhost:8080/api/items/{id}
```
