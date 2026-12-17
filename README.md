# Diction
Serve this directory with python3 -m http.server 8000 --bind 127.0.0.1 and visit http://127.0.0.1:8000. Alternatively publish its contents at the root of a GitHub Pages site or Vercel static project. No build or API keys required. Keep filenames and directories intact. Local serving works without internet. Opening the HTML directly may block MiniLM.

The default search scores keyword overlap with optional WordNet synonym matches. MiniLM ranks the top 24 candidates plus the small curated collection by cosine similarity and a keyword bonus. Results are retrieved, not generated. Shortlists can miss relevant definitions. Inference runs in a worker with an in-memory cache of up to 512 embeddings. The synonym option adds a small set of query expansions. Hosted pages require access to static files unless cached.

WordNet 3.1 (LICENSE.txt), Xenova/all-MiniLM-L6-v2 and Transformers.js 2.17.2 (Apache.txt), ONNX Runtime Web 1.14.0 (ONNX.txt).

Run python3 compare.py with Playwright and Chromium installed to compare both modes on four development examples. These examples informed ranking adjustments and do not measure general accuracy.
