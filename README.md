# Roast My Friend

A small Flask app with static frontend assets served from Vercel's `public/` directory.

## Deploy to Vercel

1. Push this project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Leave the framework/build settings at their detected defaults and deploy.
4. No environment variables are required for the current version.

The Flask entry point is `app.py`; Vercel serves files in `public/` at the site root.

## Run locally

```bash
python -m venv .venv
# Activate the environment, then:
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000.
