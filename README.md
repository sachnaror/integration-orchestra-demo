# Integration Orchestra Demo

A browser-based FastAPI demo app for explaining Jitterbit in interviews.

It includes:
- A clear overview of Jitterbit (simple + technical explanation)
- Restaurant analogy for non-technical storytelling
- Interactive integration flow simulation
- Mock API Manager Dashboard tab for API lifecycle demo (`Create -> Secure -> Monitor`)

## Project Structure

```text
integration-orchestra-demo/
├── app.py
├── requirements.txt
├── Dockerfile
├── deployment.yaml
├── service.yaml
└── web/
    ├── index.html
    ├── styles.css
    └── app.js
```

## Prerequisites

- Python 3.10+
- `pip`

## Run Locally

1. Open terminal and go to the project folder:

```bash
cd /Users/homesachin/Desktop/zoneone/practice/integration-orchestra-demo
```

2. Create and activate a virtual environment:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Start the app:

```bash
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

5. Open in browser:

- Main demo: http://localhost:8000
- API response used by UI: http://localhost:8000/api/pitch

## How to Demo in Interview

1. Start in `Overview` tab:
- Explain Jitterbit one-liner
- Walk through technical layers
- Use restaurant analogy

2. Run `Interactive Use Case Demo`:
- Click `Run Demo Flow`
- Narrate Shopify -> Jitterbit -> ERP -> Shipping -> Customer update

3. Open `Mock API Manager Dashboard` tab:
- Select security policy
- Click `Run Lifecycle Demo`
- Narrate API lifecycle with live monitor feed and KPI changes

## Optional: Run with Docker

```bash
docker build -t integration-orchestra-demo .
docker run --rm -p 8000:8000 integration-orchestra-demo
```

Then open http://localhost:8000

## Troubleshooting

- If `uvicorn` command fails directly, use:

```bash
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

- If port `8000` is busy, run on another port:

```bash
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8010
```

- If you see `ModuleNotFoundError: No module named 'websockets.typing'`:

```bash
pip install --upgrade websockets
pip install -r requirements.txt --upgrade
```

- Need a quick demo workaround (skip WebSocket protocol loading):

```bash
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000 --ws none
```
