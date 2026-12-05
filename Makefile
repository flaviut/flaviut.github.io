.PHONY: strip-metadata
strip-metadata:
	exiftool -P -overwrite_original -all= -r -ext jpg -ext jpeg -ext png -ext pdf public/assets
	# Rewrite PDFs to discard the original metadata that ExifTool leaves recoverable.
	find public/assets -type f -iname '*.pdf' \
		-exec sh -ec 'for pdf do qpdf --deterministic-id --replace-input "$$pdf"; done' sh {} +
