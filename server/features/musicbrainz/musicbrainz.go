package musicbrainz

type MusicBrainzSearchResponse struct {
	Created    string      `json:"created"`
	Count      int         `json:"count"`
	Offset     int         `json:"offset"`
	Recordings []Recording `json:"recordings"`
}

type Recording struct {
	ID               string         `json:"id"`
	Score            int            `json:"score"`
	ArtistCreditID   string         `json:"artist-credit-id"`
	Title            string         `json:"title"`
	Length           int            `json:"length,omitempty"`
	Disambiguation   string         `json:"disambiguation,omitempty"`
	Video            *bool          `json:"video"`
	ArtistCredit     []ArtistCredit `json:"artist-credit"`
	FirstReleaseDate string         `json:"first-release-date,omitempty"`
	Releases         []Release      `json:"releases,omitempty"`
}

type ArtistCredit struct {
	Name   string `json:"name"`
	Artist Artist `json:"artist"`
}

type Artist struct {
	ID             string  `json:"id"`
	Name           string  `json:"name"`
	SortName       string  `json:"sort-name"`
	Disambiguation string  `json:"disambiguation,omitempty"`
	Aliases        []Alias `json:"aliases,omitempty"`
}

type Alias struct {
	SortName  string  `json:"sort-name"`
	TypeID    string  `json:"type-id"`
	Name      string  `json:"name"`
	Locale    string  `json:"locale,omitempty"`
	Type      string  `json:"type"`
	Primary   bool    `json:"primary,omitempty"`
	BeginDate *string `json:"begin-date"`
	EndDate   *string `json:"end-date"`
}

type Release struct {
	ID             string         `json:"id"`
	StatusID       string         `json:"status-id,omitempty"`
	ArtistCreditID string         `json:"artist-credit-id"`
	Count          int            `json:"count"`
	Title          string         `json:"title"`
	Status         string         `json:"status,omitempty"`
	ArtistCredit   []ArtistCredit `json:"artist-credit"`
	ReleaseGroup   ReleaseGroup   `json:"release-group"`
	Date           string         `json:"date,omitempty"`
	Country        string         `json:"country,omitempty"`
	ReleaseEvents  []ReleaseEvent `json:"release-events,omitempty"`
	TrackCount     int            `json:"track-count"`
	Media          []Media        `json:"media,omitempty"`
}

type ReleaseGroup struct {
	ID               string   `json:"id"`
	TypeID           string   `json:"type-id,omitempty"`
	PrimaryTypeID    string   `json:"primary-type-id,omitempty"`
	Title            string   `json:"title"`
	PrimaryType      string   `json:"primary-type,omitempty"`
	SecondaryTypes   []string `json:"secondary-types,omitempty"`
	SecondaryTypeIDs []string `json:"secondary-type-ids,omitempty"`
}

type ReleaseEvent struct {
	Date string `json:"date"`
	Area Area   `json:"area"`
}

type Area struct {
	ID            string   `json:"id"`
	Name          string   `json:"name"`
	SortName      string   `json:"sort-name"`
	ISO31661Codes []string `json:"iso-3166-1-codes,omitempty"`
}

type Media struct {
	ID          string  `json:"id"`
	Position    int     `json:"position"`
	Format      string  `json:"format,omitempty"`
	Track       []Track `json:"track,omitempty"`
	TrackCount  int     `json:"track-count"`
	TrackOffset int     `json:"track-offset"`
}

type Track struct {
	ID     string `json:"id"`
	Number string `json:"number"`
	Title  string `json:"title"`
	Length int    `json:"length,omitempty"`
}
