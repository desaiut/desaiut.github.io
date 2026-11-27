# desaiut.github.io

Static portfolio (HTML/CSS/JS modules). GitHub Pages hosts it at https://desaiut.github.io/.

## Local preview

ES modules need HTTP (browsers block `type="module"` over `file://`). From the repo root:

```bash
python -m http.server 8000
```

Then open http://127.0.0.1:8000/ — do not open `index.html` directly from disk if you need terminal / ⌘K / scroll reveals.