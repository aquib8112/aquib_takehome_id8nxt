# Grounded or not

A small checker that evaluates the factual claims in an AI answer against a supplied
reference. Each claim receives a verdict, a short reason, and page-linked evidence.

[Open the hosted demo](https://aquib8112.github.io/aquib_takehome_id8nxt/)

GitHub Pages hosts the frontend. Custom PDF uploads and answer checks call the
Modal API, which permits requests from this GitHub Pages origin through CORS.

## Try it

- **Supported, Unsupported, Mixed:** three fixed examples using original brochure
  pages 4, 8, and 9. Their reference text, answers, and recorded DeepSeek judgments
  are stored in [docs/app.js](docs/app.js). JSON is visible by default and can be hidden.
  Viewing these examples makes no API calls.
- **Check your answer:** starts empty. Upload your own text-based PDF or paste a
  reference, enter an answer, and run a live check. The JSON opens automatically.
  Evidence links highlight the relevant source text.

The fixed reference pages are variables, so the original brochure PDF is not needed.
Uploads are processed in memory and are not saved by the application.

## Run locally

Use Python 3.12 (the version used locally and on Modal). Live checks require an
OpenRouter API key.

Create a project virtual environment:

```sh
python -m venv .venv
```

Activate it with `.\.venv\Scripts\Activate.ps1` in PowerShell, or
`source .venv/bin/activate` on macOS/Linux. Then install dependencies through
that environment:

```sh
python -m pip install -r backend/requirements.txt
```

Copy [backend/.env.example](backend/.env.example) to `backend/.env` and set
`OPENROUTER_API_KEY`. The real `.env` is ignored by Git.

Start the app with one command:

```sh
python backend/llm_judge.py
```

Open http://127.0.0.1:8080. The API key stays on the server.

## How it works

The application is four source files: one Python backend and three frontend files.

1. PDF extraction retains 1-based page numbers; pasted text becomes page 1.
2. A single OpenRouter request asks DeepSeek to extract factual claims and evaluate
   them against all supplied pages. Subjective remarks are ignored.
3. Each claim owns its verdict, reason, and evidence objects. Each excerpt carries
   its own page number, so separate claim and excerpt arrays cannot become misaligned.
4. Python checks the response schema and verifies every excerpt on its cited page,
   allowing PDF whitespace and Unicode ligature normalization. Invalid citations
   are rejected before a result is displayed.

The model is `deepseek/deepseek-v4.1-flash-1214`, configurable through
`OPENROUTER_MODEL`. There is one attempt per check and zero automatic retries.
Live checks make paid API calls.

## Why this approach

Exact matching verifies quote provenance, but does not recognize supported
paraphrases. Fuzzy matching finds similar wording, but similarity does not prove
support: a changed number, negation, or condition can reverse a claim.

A local NLI classifier is another valid approach for passage-claim judgments. It
would still need surrounding logic for claim extraction and evidence selection.
I chose an LLM to handle these language tasks together in one structured call,
with deterministic validation of the returned quotes. These alternatives were
considered, not benchmarked against one another.

## Verify the behavior

The three fixed tabs provide inspectable examples: supported, unsupported, and
mixed. Expand the reference text or readable breakdown to inspect the recorded
judgments and their quotes.

For a manual live check, choose **Check your answer**, paste this reference:

```text
Refunds are available within 14 days. A receipt is required.
```

Then check this answer:

```text
This is a wonderful policy. Refunds are available within 14 days.
Return shipping is free.
```

Expected behavior: ignore the subjective remark, mark the 14-day claim supported,
and mark free return shipping unsupported. The JSON should open without an
additional click. This is a small manual check, not an automated accuracy benchmark.

## Verdicts and limitations

- **Supported:** the supplied reference justifies the claim.
- **Unsupported:** the reference does not establish the claim; it is not necessarily
  false elsewhere.
- **Contradicted:** the reference explicitly conflicts with the claim.

A quote existing on a page does not prove that the model interpreted it correctly.
The judge may miss claims, qualifications, or cross-page relationships. PDF scans
and complex layouts can lose information during text extraction.

Inputs are limited to 10 MB, 100 PDF pages, 250,000 extracted characters, and a
12,000-character answer. Each fixed example is scoped to its supplied brochure page,
not the complete insurance contract.

One improvement would be a larger manually labeled evaluation set covering negation,
conditional benefits, and evidence spanning multiple pages.

## Deploy to Modal

With a Modal account configured and `backend/.env` populated:

```sh
python -m modal deploy backend/llm_judge.py
```

The same Python script serves the frontend and API. Modal receives the environment
values as a secret; the `.env` file is not included in the public assets.
