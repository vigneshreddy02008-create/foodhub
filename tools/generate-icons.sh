#!/bin/bash
# Generate PWA icons from SVG source
# Requires: Inkscape or rsvg-convert

SOURCE="public/icons/icon.svg"
OUTPUT_DIR="public/icons"
SIZES=(72 96 128 144 152 192 384 512)

echo "🎨 Generating PWA icons..."

for SIZE in "${SIZES[@]}"; do
  OUTPUT="${OUTPUT_DIR}/icon-${SIZE}x${SIZE}.png"
  
  if command -v rsvg-convert &> /dev/null; then
    rsvg-convert -w ${SIZE} -h ${SIZE} "${SOURCE}" -o "${OUTPUT}"
    echo "  ✓ Generated ${OUTPUT}"
  elif command -v inkscape &> /dev/null; then
    inkscape -w ${SIZE} -h ${SIZE} "${SOURCE}" --export-filename="${OUTPUT}" 2>/dev/null
    echo "  ✓ Generated ${OUTPUT}"
  else
    echo "  ⚠ Skipping ${SIZE}x${SIZE} - install Inkscape or librsvg"
  fi
done

echo ""
echo "✅ Icon generation complete!"
echo ""
echo "To install tools:"
echo "  macOS: brew install librsvg"
echo "  Ubuntu: sudo apt-get install librsvg2-bin"
echo "  Windows: install Inkscape or use an online converter"
