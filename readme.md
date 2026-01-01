# Matugen Zen Watcher

Auto-reloads Zen Browser colors when matugen updates the stylesheet.

## Requirements

- matugen configured to output to `~/.zen/<profile>/chrome/matugen-colors.css`
- The CSS file must be imported in your theme (e.g., add to Neo-Zen's userChrome.css):
  ```css
  @import "file:///path/to/profile/chrome/matugen-colors.css";
  @import "NeoZen/NeoZen.css";
  ```

## How it works

Polls the matugen-colors.css file every 2 seconds and reloads the stylesheet when changes are detected. This allows wallpaper changes to update browser colors without restarting Zen.

The script automatically detects your Zen profile's chrome directory.

## Installation

1. Enable "Enable installing JS from unofficial sources" in Sine settings
2. Install via Sine marketplace or import theme.json
