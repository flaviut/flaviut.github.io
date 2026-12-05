IMAGES = $(shell find public/assets/images -type f \( -name '*.jpeg' -o -name '*.jpg' -o -name '*.png' \) ! -name '*.min.*')
PREVIEWS = $(patsubst %.jpg,%.min.jpg,$(patsubst %.jpeg,%.min.jpeg,$(patsubst %.png,%.min.png,$(IMAGES))))

.PHONY: prepare-media
prepare-media: $(PREVIEWS)
	exiftool -P -overwrite_original -all= -r -ext jpg -ext jpeg -ext png -ext pdf public/assets

%.min.jpg: %.jpg
	magick $< -resize '570x>' -quality 85 -strip $@
%.min.jpeg: %.jpeg
	magick $< -resize '570x>' -quality 85 -strip $@
%.min.png: %.png
	magick $< -resize '570x>' -quality 85 -strip $@
