.PHONY: prepare cli test build
# make prepare CATALOG=/path/to/blog/data/tool-catalog.json for an unpublished local catalog.
prepare:
	node scripts/prepare.cjs $(if $(CATALOG),"$(CATALOG)")

cli:
	go run .

test:
	node --test scripts/*.test.cjs
	go test ./...

build:
	go build -o bin/cmdtreemap .
