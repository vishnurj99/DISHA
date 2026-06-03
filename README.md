# DISHA, Career Pathway Intelligence

Front-end-only hackathon MVP for a government skilling and education use case.

DISHA is a mocked React prototype showing how a government-administered intelligence layer can sit on top of India's Digital Public Infrastructure, including APAAR, DigiLocker, Beckn, and NSQF/NCO skill mapping. It demonstrates explainable, aggregate-aware pathway recommendations for learner career guidance.

## Demo Flow

1. Open the Career Counselor view.
2. Select Lakshmi R., the pinned non-STEM learner persona.
3. Review verified credentials, explainable pathway recommendations, and the anti-herding saturation alert.
4. Switch to Learner to see Lakshmi's phone-first experience.
5. Switch to Educator to inspect cohort-level curriculum gaps.
6. Switch to Government Admin to view supply-demand heatmaps and guardrails.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The app is fully self-contained in the browser. It uses in-memory mock data only, with no backend, no localStorage, and no real API calls.
