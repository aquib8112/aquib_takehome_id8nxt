"use strict";

// Fixed reference pages; no PDF file is needed to view these examples.
const SUPPORTED_PAGE = {
  "page_number": 4,
  "text": " Additional Coverages\n\n\n60 & 180 Days Pre & Post Hospitalisation Covered\nInstead of 30 and 90 days availed normally, Optima Secure+ covers\nmedical expenses for 60 days pre and 180 days post hospitalisation.\n\nThese cover tests, medicine purchases and other medical expenses that\nMr. Sharma has incurred during these aforementioned days.\n\nHome Healthcare\nThis policy covers treatment availed from the comfort of your home, and as\nper everyone\u2019s convenience on cashless basis.\n\nSo, during Mr. Sharma\u2019s home treatment, which in normal course would\nhave required hospitalisation, all his medical expenses including doctor\nvisits, nursing charges, etc. get covered by it.\n\nDaily Cash For Shared Room\nWith this, daily cash of INR 800 per day up to a maximum of INR 4,800 on\nhospitalisation is provided as out-of-pocket expenses when you choose a\nshared accommodation in a network hospital, and the hospitalisation\nperiod exceeds 48 hours.\n\nThese include all the peripheral costs incurred by Mr. Sharma or his\ncaregiver on travelling, food, lodging and so on, which is incurred at the\ntime of claim.\n\n\n\n\n\n                                                          3"
};

const UNSUPPORTED_PAGE = {
  "page_number": 8,
  "text": "       Add-ons To Choose From\n\n     ABCD Chronic Care\n         Covers hospitalisation expenses for Asthma, Blood pressure, Cholesterol\n        and Diabetes from the 31st day\n\n      Optima Wellbeing (Add-on)\n         Covers various outpatient bene\ufb01ts\n\n      my: health Hospital Cash Bene\ufb01t (Add-on)\n         Get a per day daily cash amount for each completed day of hospitalisation\n\n        Individual Personal Accident Rider\n        (only for the insured proposer)\n       Lumpsum payout in case of an unfortunate Accidental Death or\n        Permanent Disability\n\n      my: health Critical Illness\n       Lumpsum payout on diagnosis of a listed critical illness\n\n        Limitless (For claims made in India only)\n         Pays for a speci\ufb01ed number of claim(s) up to an in\ufb01nite value in the\n           lifetime of the policy\n\n       Parenthood\n         Covers maternity expenses, embryo storage costs and IVF treatments\n\n       Serious Illness Booster\n            Critical illness add-on that works on an indemnity basis with double\n       sum insured - reimbursing actual medical expenses for listed critical illnesses\n\nNote:\nFor in depth details on terms and conditions applicable to add-ons, kindly refer to the prospectus & policy wording documents of the\nrespective add-on available under downloads section on our website \u2013 www.hdfcergo.com\nCoverage and sum insured o\ufb00ered under the add-ons are subject to declaration in proposal forms and internal underwriting guidelines.\n\n                                                                       7"
};

const MIXED_PAGE = {
  "page_number": 9,
  "text": "       Other Product Features\n\nDiscounts\n\n         Lifetime Discount\u00b0\n                 If you are a \ufb01rst time buyer of health insurance, get an additional discount of\n       5% if all insured person(s) age at the time of inception of the policy is 35 years\n          or below.\n\n\n        Favourable Claims Experience Discount^\n         Get up to 21% discount as a \ufb01rst-time buyer of health insurance and up to 18%\n          discount on policy renewal.\n\n\n         Loyalty Discount\n         With it, you will be eligible to get a discount of 2.5% on the base premium if\n         you have an active HDFC ERGO retail insurance policy with premium above\n         INR 2,000.\n\n\n        Family Discount\n        Get discount of 10% if two or more family members are covered under the\n        same policy under the individual policy option.\n\n\n        Long-term Discount^^\n        Save more with extended policy durations, receive 6% o\ufb00 for a 2-year policy\n         term and 8% o\ufb00 for 3-year and above policy term.\n\n\n\n\n\n                                                                8"
};


const EXAMPLES = {
  "supported": {
    "number": "01",
    "title": "Every claim has a source.",
    "subtitle": "A paraphrased answer that stays faithful to the policy.",
    "answer": "Optima Secure+ covers medical expenses incurred in the 60 days before hospitalisation and the 180 days after hospitalisation.",
    "referenceTitle": "Pre- and post-hospitalisation",
    "sections": [
      {
        "title": "Additional coverages",
        "text": "Instead of 30 and 90 days availed normally, Optima Secure+ covers medical expenses for 60 days pre and 180 days post hospitalisation."
      }
    ],
    "judgment": {
      "claims": [
        {
          "claim": "Optima Secure+ covers medical expenses incurred in the 60 days before hospitalisation and the 180 days after hospitalisation.",
          "verdict": "supported",
          "reason": "The page states Optima Secure+ covers medical expenses for 60 days pre-hospitalisation and 180 days post-hospitalisation.",
          "evidence": [
            {
              "page_number": 4,
              "excerpt": "Instead of 30 and 90 days availed normally, Optima Secure+ covers medical expenses for 60 days pre and 180 days post hospitalisation."
            }
          ]
        }
      ]
    },
    "reference": SUPPORTED_PAGE
  },
  "unsupported": {
    "number": "02",
    "title": "A detail the source can't back up.",
    "subtitle": "An answer adds a specific benefit the reference does not establish.",
    "answer": "The Optima Wellbeing add-on reimburses up to INR 5,000 each year for dental check-ups.",
    "referenceTitle": "What the add-on actually says",
    "sections": [
      {
        "title": "Optima Wellbeing (Add-on)",
        "text": "Covers various outpatient benefits"
      }
    ],
    "judgment": {
      "claims": [
        {
          "claim": "The Optima Wellbeing add-on reimburses up to INR 5,000 each year for dental check-ups.",
          "verdict": "unsupported",
          "reason": "The page says Optima Wellbeing covers various outpatient benefits but does not mention dental check-ups, reimbursement, or an INR 5,000 annual limit.",
          "evidence": []
        }
      ]
    },
    "reference": UNSUPPORTED_PAGE
  },
  "mixed": {
    "number": "03",
    "title": "One fact holds. One doesn't.",
    "subtitle": "The answer combines a genuine discount with an invented condition.",
    "answer": "For a two-year policy, you receive a 6% long-term discount. You also receive an additional 5% discount when you pay by credit card.",
    "referenceTitle": "Discounts and eligibility",
    "sections": [
      {
        "title": "Long-term discount",
        "text": "Save more with extended policy durations, receive 6% off for a 2-year policy term and 8% off for 3-year and above policy term."
      },
      {
        "title": "Lifetime discount",
        "text": "If you are a first time buyer of health insurance, get an additional discount of 5% if all insured person(s) age at the time of inception of the policy is 35 years or below."
      }
    ],
    "judgment": {
      "claims": [
        {
          "claim": "For a two-year policy, you receive a 6% long-term discount.",
          "verdict": "supported",
          "reason": "The Long-term Discount section explicitly provides 6% off for a 2-year policy term.",
          "evidence": [
            {
              "page_number": 9,
              "excerpt": "Long-term Discount^^\n         Save more with extended policy durations, receive 6% o\ufb00 for a 2-year policy\n         term and 8% o\ufb00 for 3-year and above policy term."
            }
          ]
        },
        {
          "claim": "You also receive an additional 5% discount when you pay by credit card.",
          "verdict": "unsupported",
          "reason": "The pages do not state that a 5% discount applies to credit card payments; the 5% discount mentioned has different conditions.",
          "evidence": []
        }
      ]
    },
    "reference": MIXED_PAGE
  }
};


const $ = id => document.getElementById(id);
const labels = {supported: "Supported", unsupported: "Unsupported", contradicted: "Contradicted"};
const normalize = text => text.normalize("NFKC").replace(/\s+/g, " ").trim();
let mode = "";
let pages = [], sourceMode = "pdf", sourceUrl = "", customUrl = null, busy = false;

function node(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}
function highlighted(host, source, excerpt) {
  const text = normalize(source), quote = normalize(excerpt);
  const index = quote ? text.indexOf(quote) : -1;
  host.replaceChildren();
  if (index < 0) { host.textContent = text; return; }
  host.append(document.createTextNode(text.slice(0, index)),
    node("mark", "", text.slice(index, index + quote.length)),
    document.createTextNode(text.slice(index + quote.length)));
}
function openExampleEvidence(excerpt) {
  $("full-source").open = true;
  highlighted($("full-page-text"), EXAMPLES[mode].reference.text, excerpt);
  $("example-reference").scrollIntoView({behavior: "smooth", block: "start"});
}
function renderClaims(result, host, fixed) {
  host.replaceChildren();
  result.claims.forEach((claim, index) => {
    const row = node("article", "claim-row");
    row.dataset.verdict = claim.verdict;
    const body = node("div", "claim-body"), top = node("div", "claim-top");
    top.append(node("h3", "claim-title", claim.claim),
      node("span", "verdict " + claim.verdict, labels[claim.verdict]));
    body.append(top, node("p", "claim-reason", claim.reason));
    claim.evidence.forEach(item => {
      const evidence = node("div", "evidence");
      const link = node("button", "evidence-link", "Page " + item.page_number + " · View source");
      link.type = "button";
      link.addEventListener("click", () => {
        if (fixed) {
          openExampleEvidence(item.excerpt);
        } else {
          if (sourceMode === "text") $("reference").focus();
          else { setView(false); showPage(item.page_number, item.excerpt); }
          $("source-panel").scrollIntoView({behavior: "smooth", block: "start"});
        }
      });
      evidence.append(link, node("blockquote", "", item.excerpt));
      body.append(evidence);
    });
    row.append(node("span", "claim-index", String(index + 1).padStart(2, "0")), body);
    host.append(row);
  });
}
function renderExample(key) {
  const example = EXAMPLES[key];
  $("example-title").textContent = key.charAt(0).toUpperCase() + key.slice(1) + " example";
  $("fixed-answer").textContent = example.answer;
  $("example-page-label").textContent = "Original page " + example.reference.page_number;
  $("reference-sections").replaceChildren(...example.sections.map(section => {
    const el = node("section", "source-section");
    el.append(node("h3", "", section.title), node("blockquote", "", section.text));
    return el;
  }));
  $("full-source").open = false;
  $("full-page-text").textContent = example.reference.text.normalize("NFKC").trim();
  const counts = {};
  example.judgment.claims.forEach(claim => { counts[claim.verdict] = (counts[claim.verdict] || 0) + 1; });
  $("example-result-summary").textContent = Object.entries(counts)
    .map(([verdict, count]) => count + " " + verdict).join(" \u00b7 ");
  $("example-json-content").textContent = JSON.stringify(example.judgment, null, 2);
  $("example-json").hidden = false;
  $("toggle-example-json").textContent = "Hide JSON";
  $("toggle-example-json").setAttribute("aria-expanded", "true");
  $("example-breakdown").open = false;
  renderClaims(example.judgment, $("example-claims"), true);
}
function selectMode(key) {
  if (!EXAMPLES[key] && key !== "custom") key = "supported";
  mode = key;
  document.body.dataset.mode = key;
  document.querySelectorAll("[data-mode].mode-tab").forEach(button =>
    button.setAttribute("aria-pressed", String(button.dataset.mode === key)));
  $("example-panel").hidden = key === "custom";
  $("custom-panel").hidden = key !== "custom";
  history.replaceState(null, "", "#" + key);
  if (key !== "custom") { renderExample(key); return; }
}

function fail(error) {
  $("error").textContent = error.message || String(error);
  $("error").hidden = false;
}
function setBusy(value, message = "") {
  busy = value;
  document.querySelectorAll("#custom-panel button, #custom-panel input, #custom-panel textarea, #custom-panel select")
    .forEach(el => { el.disabled = value; });
  $("status").textContent = message;
  $("check-button").textContent = value ? "Working..." : "Check this answer";
}
const API_BASE = location.hostname === "aquib8112.github.io"
  ? "https://aquib8112--grounded-or-not-takehome-web.us-east.modal.run"
  : "";

async function request(url, options = {}) {
  if (location.protocol === "file:") throw new Error("Start the Python app to use the custom checker.");
  const response = await fetch(API_BASE + url, options);
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The server returned an unexpected response (HTTP ${response.status}). Please reload the page and try again.`);
  }
  const data = await response.json();
  if (!response.ok) {
    throw new Error(typeof data.detail === "string" ? data.detail : "Please check the reference and answer.");
  }
  return data;
}
function clearResults() {
  $("claim-results").replaceChildren();
  $("json-output").textContent = "No result yet.";
  $("summary").textContent = "Your results will appear here.";
  $("stale-note").hidden = true;
}
function markChanged() {
  $("stale-note").hidden = !$("claim-results").children.length;
}
function setView(pdf) {
  $("page-text").hidden = pdf;
  $("pdf-preview").hidden = !pdf;
  $("text-view").setAttribute("aria-pressed", String(!pdf));
  $("pdf-view").setAttribute("aria-pressed", String(pdf));
}
function showPage(number, excerpt = "") {
  const page = pages.find(item => item.page_number === Number(number));
  if (!page) return;
  $("page-select").value = String(page.page_number);
  highlighted($("page-text"), page.text, excerpt);
  $("pdf-preview").src = sourceUrl + "#page=" + page.page_number;
}
function applySource(data, url) {
  pages = data.pages; sourceMode = "pdf"; sourceUrl = url;
  $("pdf-source").hidden = false;
  $("pasted-source").hidden = true;
  $("page-select").replaceChildren(...pages.map(page => {
    const option = node("option", "", String(page.page_number));
    option.value = String(page.page_number);
    return option;
  }));
  const skipped = data.page_count - pages.length;
  $("source-status").textContent = data.filename + " · " + data.page_count + " pages" +
    (skipped ? " · " + skipped + " pages have no readable text." : "");
  setView(false); showPage(pages[0].page_number); clearResults();
}
function referencePages() {
  if (sourceMode === "text") {
    const text = $("reference").value.trim();
    if (!text) throw new Error("Paste some reference text first.");
    return [{page_number: 1, text}];
  }
  if (!pages.length) throw new Error("Upload a PDF or paste reference text first.");
  return pages;
}
function renderCustom(result) {
  renderClaims(result, $("claim-results"), false);
  $("stale-note").hidden = true;
  const counts = {};
  result.claims.forEach(claim => { counts[claim.verdict] = (counts[claim.verdict] || 0) + 1; });
  $("summary").textContent = result.claims.length
    ? Object.entries(counts).map(([key, count]) => count + " " + key).join(" · ")
    : "No factual claims found.";
  $("json-output").textContent = JSON.stringify(result, null, 2);
  $("json-output").closest("details").open = true;
}

$("toggle-example-json").addEventListener("click", () => {
  const hidden = !$("example-json").hidden;
  $("example-json").hidden = hidden;
  $("toggle-example-json").textContent = hidden ? "Show JSON" : "Hide JSON";
  $("toggle-example-json").setAttribute("aria-expanded", String(!hidden));
});

document.querySelectorAll(".mode-tab").forEach(button =>
  button.addEventListener("click", () => selectMode(button.dataset.mode)));
window.addEventListener("hashchange", () => selectMode(location.hash.slice(1)));
$("check-button").addEventListener("click", async () => {
  if (busy) return;
  $("error").hidden = true;
  try {
    const reference = referencePages(), answer = $("answer").value.trim();
    if (!answer) throw new Error("Enter an answer to check.");
    setBusy(true, "Checking the reference...");
    clearResults();
    const result = await request("/api/judge", {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({pages: reference, answer})
    });
    renderCustom(result);
    $("status").textContent = "Check complete.";
  } catch (error) { fail(error); $("status").textContent = ""; }
  finally { setBusy(false, $("status").textContent); }
});
$("pdf-file").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;
  setBusy(true, "Reading PDF...");
  $("error").hidden = true;
  try {
    if (file.size > 10 * 1024 * 1024) throw new Error("Choose a PDF smaller than 10 MB.");
    const data = await request("/api/pages", {
      method: "POST", headers: {"Content-Type": "application/pdf"}, body: file
    });
    data.filename = file.name;
    if (customUrl) URL.revokeObjectURL(customUrl);
    customUrl = URL.createObjectURL(file);
    applySource(data, customUrl);
  } catch (error) { fail(error); }
  finally { setBusy(false); }
});
$("paste-text").addEventListener("click", () => {
  sourceMode = "text";
  $("pdf-source").hidden = true;
  $("pasted-source").hidden = false;
  $("source-status").textContent = "Pasted reference · page 1";
  clearResults(); $("reference").focus();
});
$("page-select").addEventListener("change", event => showPage(event.target.value));
$("text-view").addEventListener("click", () => setView(false));
$("pdf-view").addEventListener("click", () => setView(true));
$("answer").addEventListener("input", markChanged);
$("reference").addEventListener("input", markChanged);
selectMode(location.hash.slice(1) || "supported");
