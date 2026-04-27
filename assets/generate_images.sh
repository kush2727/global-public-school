#!/bin/bash

# Create placeholder images using ImageMagick or convert
# These are SVG-based placeholders that will display as images

# Gallery 1 - Classroom Learning
cat > ./assets/gallery-1.svg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#87CEEB"/>
  <rect y="150" width="400" height="150" fill="#D2B48C"/>
  <rect x="50" y="80" width="300" height="100" fill="#FFE4B5" stroke="#8B4513" stroke-width="2"/>
  <circle cx="100" cy="120" r="15" fill="#FFB6C1"/>
  <circle cx="150" cy="110" r="15" fill="#FFB6C1"/>
  <circle cx="200" cy="115" r="15" fill="#FFB6C1"/>
  <circle cx="250" cy="120" r="15" fill="#FFB6C1"/>
  <circle cx="300" cy="110" r="15" fill="#FFB6C1"/>
  <text x="200" y="280" font-size="20" text-anchor="middle" fill="#333">Classroom Learning</text>
</svg>
SVG

# Gallery 2 - Sports Activities
cat > ./assets/gallery-2.svg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#90EE90"/>
  <circle cx="200" cy="150" r="40" fill="#FF6347"/>
  <circle cx="150" cy="100" r="12" fill="#FFB6C1"/>
  <circle cx="250" cy="100" r="12" fill="#FFB6C1"/>
  <rect x="100" y="180" width="200" height="10" fill="#8B4513"/>
  <text x="200" y="280" font-size="20" text-anchor="middle" fill="#333">Sports Activities</text>
</svg>
SVG

# Gallery 3 - Science Lab
cat > ./assets/gallery-3.svg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#E6E6FA"/>
  <rect x="80" y="100" width="60" height="80" fill="#FFE4E1" stroke="#000" stroke-width="2"/>
  <rect x="160" y="100" width="60" height="80" fill="#FFE4E1" stroke="#000" stroke-width="2"/>
  <rect x="240" y="100" width="60" height="80" fill="#FFE4E1" stroke="#000" stroke-width="2"/>
  <circle cx="110" cy="80" r="8" fill="#FF69B4"/>
  <circle cx="190" cy="80" r="8" fill="#FF69B4"/>
  <circle cx="270" cy="80" r="8" fill="#FF69B4"/>
  <text x="200" y="280" font-size="20" text-anchor="middle" fill="#333">Science Lab</text>
</svg>
SVG

# Gallery 4 - Annual Events
cat > ./assets/gallery-4.svg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#FFE4B5"/>
  <polygon points="200,50 250,150 150,150" fill="#FFD700"/>
  <polygon points="100,100 130,160 70,160" fill="#FF69B4"/>
  <polygon points="300,100 330,160 270,160" fill="#FF69B4"/>
  <circle cx="200" cy="200" r="30" fill="#FF6347"/>
  <text x="200" y="280" font-size="20" text-anchor="middle" fill="#333">Annual Events</text>
</svg>
SVG

# Gallery 5 - Cultural Programs
cat > ./assets/gallery-5.svg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#DDA0DD"/>
  <rect x="150" y="80" width="100" height="120" fill="#FFE4E1" stroke="#8B008B" stroke-width="2"/>
  <circle cx="180" cy="120" r="10" fill="#FFB6C1"/>
  <circle cx="220" cy="120" r="10" fill="#FFB6C1"/>
  <polygon points="200,160 190,180 210,180" fill="#FFB6C1"/>
  <text x="200" y="280" font-size="20" text-anchor="middle" fill="#333">Cultural Programs</text>
</svg>
SVG

# Gallery 6 - Campus Tour
cat > ./assets/gallery-6.svg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#B0E0E6"/>
  <polygon points="150,80 200,50 250,80 250,150 150,150" fill="#CD853F"/>
  <rect x="170" y="100" width="20" height="20" fill="#87CEEB"/>
  <rect x="210" y="100" width="20" height="20" fill="#87CEEB"/>
  <polygon points="200,50 190,70 210,70" fill="#8B4513"/>
  <rect x="100" y="160" width="200" height="80" fill="#90EE90"/>
  <text x="200" y="280" font-size="20" text-anchor="middle" fill="#333">Campus Tour</text>
</svg>
SVG

echo "SVG placeholder images created!"
