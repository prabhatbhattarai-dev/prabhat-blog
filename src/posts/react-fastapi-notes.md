---
title: "React + FastAPI Notes: What I Learned Building Sathi AI"
date: "2026-09-16"
category: "Web Development"
excerpt: "Practical lessons from connecting a React interface to a small FastAPI service for Sathi AI."
cover: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&q=80"
tags: ["React", "FastAPI", "Python"]
readTime: "6 min read"
---

Sathi AI gave me a useful excuse to connect two tools I wanted to understand better: React in the browser and FastAPI on the server. The first challenge was not machine learning. It was agreeing on a simple contract between the two sides.

I started by writing down the request and response shape. A React form sends a JSON object to one endpoint; the API validates it with a Pydantic model and returns a predictable response. That makes mistakes easier to find. If the frontend expects `answer` but the backend returns `message`, the mismatch is visible instead of becoming a mysterious blank screen.

FastAPI's interactive API documentation was especially helpful during development. I could try a request directly, check validation errors, and confirm what the endpoint did before wiring it into the interface. On the React side, I treated loading, success and failure as separate states. A disabled submit button prevents accidental repeats, and a clear error message is much more useful than silently doing nothing.

Cross-origin requests were another practical lesson. During local development, the Vite app and API usually run on different ports, so the backend needs a narrowly configured CORS policy for the frontend origin. It is tempting to allow every origin to make the error disappear; that is not a good production default. Configuration should match the environments you actually use.

I also learned to keep secrets on the server. API keys do not belong in a browser bundle or a public repository. Environment variables and deployment settings give the backend a safer place to read them.

There is plenty I would improve with more time: request timeouts, better logging, and tests for both the API contract and the UI's unhappy paths. Still, the project taught me that a reliable full-stack feature is mostly careful boundaries. Small endpoints, explicit data shapes and visible states make the whole system easier to reason about.
