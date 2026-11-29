import sys
from pathlib import Path
from markdown_it import MarkdownIt

source = Path("CHANGELOG.md").read_text()
history = MarkdownIt().render(source)
Path(sys.argv[1]).write_text(f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Version history | ViewLingo</title>
<link rel="canonical" href="https://viewlingo.foundby.kr/CHANGELOG">
<link rel="stylesheet" href="/css/feedback.css?v=2026112903">
<script src="js/legacy-site.js"></script>
</head><body><main><p><a href="/">ViewLingo</a></p>{history}</main></body></html>
""")
