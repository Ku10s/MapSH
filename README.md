# MapSH: public land shooting and trails map

A phone web app for BLM and National Forest land in California, Nevada, Arizona and Oregon: shooting areas, closures, off-road routes, live satellite and topo pictures, GPS, turn-by-turn directions, place search, saved places, and fire weather warnings. It works with no signal for places you save first.

**A guide, not legal advice.** It can't see houses, people, posted signs or new orders. Check with the field office or ranger station the same day.

- Land ownership: BLM Surface Management Agency records (close-up areas built in, elsewhere looked up live)
- City limits, highways and coastline: US Census 2025. County limits: San Bernardino County Code 22.0101 to 22.0106, Riverside County Ord. 514
- Roads: BLM route data and US Census TIGER 2025. Water: US Census TIGER 2025
- Pictures and contours: USGS The National Map
- Fire weather warnings and forecast: National Weather Service
- Routes: OSRM public server. Place search: Photon. Nearby buildings and roads: Overpass. All © OpenStreetMap contributors
- Feature ideas from [pdaddy-afk/public-land](https://github.com/pdaddy-afk/public-land) (MIT); no code copied

Plain files with no build step. Serve the folder with any static host, such as GitHub Pages.
