#!/bin/sh
# Downloads the public-domain Natural Earth border files that build-borders.js reads.
set -e
cd "$(dirname "$0")"; mkdir -p data
for f in ne_10m_admin_0_countries ne_10m_admin_0_map_units ne_10m_admin_0_disputed_areas ne_10m_admin_0_boundary_lines_disputed_areas; do
  curl -fL -o "data/$f.geojson" "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/$f.geojson"
done
