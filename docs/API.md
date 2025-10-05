# API Documentation

## Data Structures

### Standard Object
```javascript
{
  id: "pmbok",
  name: "PMBOK 7th Edition",
  fullName: "Project Management Body of Knowledge",
  color: "blue",
  sections: [...]
}
```

### Section Object
```javascript
{
  id: "pmbok-1",
  title: "1. Introduction",
  content: "Full text content...",
  subsections: ["1.1 Purpose", "1.2 Audience"]
}
```

### Comparison Insight Object
```javascript
{
  topic: "stakeholder",
  similarities: [...],
  differences: [...],
  unique: {
    pmbok: "...",
    prince2: "...",
    iso: "..."
  }
}
```

## Functions

### Search
```javascript
filteredSections = sections.filter(section =>
  section.title.includes(query) ||
  section.content.includes(query)
);
```

### Bookmark Toggle
```javascript
toggleBookmark(sectionId) {
  // Adds or removes bookmark
  // Persists to localStorage
}
```

### Process Generation
```javascript
generateProcess(scenario) {
  // Returns recommendation string
  // Based on size, complexity, type, industry
}
```

## Local Storage

### Bookmarks
- Key: `pm-standards-bookmarks`
- Format: Array of section IDs
- Example: `["pmbok-1", "prince2-3"]`

## Browser Compatibility

- Modern browsers (ES6+)
- No IE11 support
- Mobile responsive