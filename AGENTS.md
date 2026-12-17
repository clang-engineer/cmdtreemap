# Repository agent instructions
- This repository owns only the cmdtreemap Go TUI and its generated offline catalog snapshot.
- The canonical catalog and tool reference documents live in clang-engineer/clang-engineer.github.io (data/tool-catalog.json and _posts/cheatsheets/; tool ecosystem guides remain under _posts/reference/tools/).
- Do not edit catalog.json manually; run make prepare (optionally CATALOG=/path/to/local/catalog.json).
- Validate with node --test scripts/*.test.cjs, go test ./..., go vet ./..., and go build.
- Do not modify unrelated tool documents or recreate a second catalog source in this repository.
