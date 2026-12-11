import type { Project } from "@/lib/types";

/**
 * The project registry. Adding a project = adding an object here (and,
 * optionally, a thumbnail under public/projects/<id>/). Nothing else in the
 * UI is project-specific. Order here only breaks ties; see getProjects().
 */
export const projects: Project[] = [
  {
    id: "swirl",
    name: "Swirl",
    description:
      "Finds frozen yoghurt deals around Melbourne. It reads what shops post, Gemini pulls out the offers, and I check them before they go up.",
    category: "Applications",
    technologies: ["Python", "Gemini", "PostgreSQL", "Docker", "Next.js", "TypeScript", "Tailwind CSS", "launchd"],
    status: "live",
    thumbnail: "/projects/swirl/thumbnail.svg",
    liveUrl: { subdomain: "swirl" },
    deployed: true,
    deploymentNote:
      "The scrapers and database run on a home server. The public page is a static build that gets pushed to Cloudflare after each scrape and at midnight.",
    githubUrl: "https://github.com/parthivkurup/swirl",
    lastUpdated: "2026-11-03",
    featured: true,
    overview: [
      "I wanted one place to see which froyo shops in Melbourne had a deal on today. Most of them only post promos on Instagram, so I built something that reads those posts for me. It's for me and a few friends.",
      "Every post gets saved as it was, Gemini turns it into structured offers, and most of them wait for me to review before they show up. Deals straight from a chain's own website can go up automatically if the model is confident. I care more about the page being right than about it having everything, so anything I can't confirm gets marked or left off.",
    ],
    features: [
      "The front page sorts deals by whether you can use them today, then by how soon they end. Old or unconfirmed ones get pushed down and greyed out instead of hidden.",
      "A review queue I run from the keyboard (j and k to move, a to approve, r to reject). It shows the original post next to everything the model pulled out, and I can edit any field.",
      "Reposts get flagged as possible duplicates before I see them, so the same deal doesn't get listed twice.",
      "A nightly job expires old deals, re-checks the ones that have a source page, and merges duplicates. Merges can be undone and nothing gets deleted.",
      "A form for sending in a photo of a promo sign in a shop. It only runs locally for now.",
      "launchd runs the scrape twice a day, and every scrape and extract writes JSON logs.",
    ],
    sections: [
      {
        title: "How the pipeline works",
        body: [
          "The scrapers only save raw posts. They never write deals. Extraction is its own step, so when I change the prompt I can re-run it over every post I've saved, and any deal on the site can be traced back to the post it came from.",
        ],
        steps: [
          { label: "Scrape", detail: "Shop posts and promo pages" },
          { label: "raw_captures", detail: "Saved as-is" },
          { label: "Extract", detail: "Gemini, fixed schema" },
          { label: "Pending", detail: "Duplicates flagged" },
          { label: "Review", detail: "I check it" },
          { label: "Dashboard", detail: "Approved only" },
        ],
      },
      {
        title: "Rules for what the page shows",
        body: [
          "If someone's going to walk to a shop because of this page, it has to be right. These rules are written into the spec, and some are enforced by the database.",
        ],
        bullets: [
          "Prices always show their unit. If it's $3 per 100g it says $3 / 100g, never just $3.",
          "If I can re-check a deal's source page, it says \"checked\" with a date. If it came from a one-off photo it says \"seen\". How old a deal is gets worked out from when it was actually seen, not when I approved it.",
          "Every deal is tagged Melbourne, other or unknown. Anything tagged other never makes it onto the page, and the automatic publish path skips anything that isn't confirmed Melbourne.",
          "No store-level claims. A deal either says it's at all of a chain's locations or doesn't say where.",
          "Duplicates get merged, never rejected or deleted, so a real promo can't quietly disappear.",
        ],
      },
      {
        title: "Testing the extractor",
        body: [
          "I test it on the fixtures I wrote the prompt against, on a holdout set it never saw, and on a set where the offer only appears in an image. HOLDOUT.md has the full write-up, including the times I got it wrong.",
        ],
        bullets: [
          "There was a bug where an empty response from the model got counted as \"no deals\". The batch call rejected it as malformed, then the fallback accepted it. Posts were marked as processed with no deal and nothing in the logs, so every zero-deal result before the fix is suspect.",
          "Results are cached per caption. For a while a passing test run with 0 API calls just meant the cache matched, not that the model still worked. Now a plain test run only reads the cache and fails if anything's missing.",
          "I tried sending several images in one request. Details from one image started showing up in another, so I dropped it.",
        ],
      },
      {
        title: "Notes",
        bullets: [
          "The scrapers, extraction and nightly jobs run on a home Ubuntu server on systemd timers, with Postgres alongside them.",
          "The GitHub repo is a cleaned-up copy. The Instagram scraper isn't in it and the holdout captions are left out.",
          "Store pages and menu prices aren't built yet. Deals came first.",
        ],
      },
    ],
  },
  {
    id: "credit-default",
    name: "Lending Club default model",
    description:
      "Predicts which Lending Club loans go bad. On 2015 loans it ranks risk better than Lending Club's own grades and makes about 14% more profit at the same approval rate.",
    category: "AI & Machine Learning",
    technologies: ["Python", "LightGBM", "scikit-learn", "SHAP", "Optuna", "DuckDB", "pandas"],
    status: "completed",
    githubUrl: "https://github.com/parthivkurup/credit-default",
    lastUpdated: "2026-12-11",
    featured: true,
    overview: [
      "Lending Club grades every loan from A1 to G5, and the interest rate comes from that grade. I wanted to see if a model built only from the application could beat the grades, measured by AUC and by the money the loans actually made.",
      "I trained on 2012-13 loans, tuned on 2014, and didn't touch 2015 until the very end. On 2015 the LightGBM model gets an AUC of 0.688 against 0.679 for Lending Club's sub-grades. Approving the same number of loans, it makes $132.1M against $115.8M approving by grade, about 14% more.",
    ],
    features: [
      "A logistic regression and a LightGBM model, both compared against Lending Club's sub-grades on the same out-of-time split.",
      "Profit worked out from what borrowers actually repaid, after collection fees and Lending Club's 1% servicing fee, not just from AUC.",
      "Bootstrap intervals on the profit comparisons, so a gap only counts if it isn't noise.",
      "Calibrated probabilities, SHAP explanations for the model overall and for single loans, and label-free drift checks.",
      "The final test run refuses to run twice, and I wrote down what I expected it to show before running it.",
    ],
    sections: [
      {
        title: "Worse AUC, more profit",
        body: [
          "The logistic model actually loses to the sub-grades on 2015 AUC (0.676 vs 0.679), and its approved loans default slightly more often. It still makes $12.7M more at 50% approval. AUC only scores how loans are ranked by risk. Profit also depends on the interest rate, and the model picks up loans that pay more than their real risk deserves. That's what convinced me AUC alone was the wrong goal.",
        ],
      },
      {
        title: "What didn't go to plan",
        bullets: [
          "Both models under-predict 2015 defaults by about 1.1 points. 2015 loans went bad more often, and none of the drift checks on the inputs saw it coming. I predicted the 1.1 points before opening the test set.",
          "Maximising total profit just says lend to almost everyone, because nearly every loan was profitable at Lending Club's prices. Profit per dollar lent, which peaks at about 50% approval for both models, turned out to be the useful measure.",
          "Every loan in the data was already approved by Lending Club, so I can't say anything about the people they turned away.",
        ],
      },
    ],
    screenshots: [
      {
        src: "/projects/credit-default/calibration_test.png",
        alt: "Reliability curves for both models on 2015 loans, sitting slightly above the diagonal",
        caption: "Predicted vs actual default rate on 2015 loans. Both models come in about 1.1 points low.",
      },
      {
        src: "/projects/credit-default/profit.png",
        alt: "Net profit against share of loans approved for Lending Club grades, logistic regression and LightGBM",
        caption: "Net profit at each approval rate on 2014 loans. Both models beat the grades until everyone is approved.",
      },
      {
        src: "/projects/credit-default/default_rate.png",
        alt: "Default rate of approved loans against share of loans approved for grades and both models",
        caption: "Default rate of the approved loans on 2014 loans. LightGBM picks the safest loans at every volume.",
      },
      {
        src: "/projects/credit-default/shap_beeswarm.png",
        alt: "SHAP summary plot of the top 15 features in the LightGBM model",
        caption: "What drives the LightGBM model. FICO and income matter most, roughly equally, then loan amount.",
      },
    ],
  },
];
