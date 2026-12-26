# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal priority:

- **Academia** – professors, research labs, admission committees and potential research collaborators evaluating Nguyen The Minh Duc as a researcher.
- **Industry** – recruiters and hiring managers for AI Engineer roles evaluating whether he can build and ship real AI systems.

Both arrive with limited time (often from a CV, an email, a paper or a GitHub profile) and need to grasp quickly who he is, what he has built and what he has published.

## Product Purpose

Personal homepage / portfolio of Nguyen The Minh Duc, AI Engineer & AI Researcher.

Success means a visitor quickly understands his work and then does one of the following:

1. **Reads his papers** (PDF / arXiv / DOI / code links).
2. **Contacts him by email.**

## Positioning

He is both an engineer who **builds real, working AI products** and a researcher with **papers at top venues** (CVPR Findings, NeurIPS, PRICAI Best Paper). The combination of shipped products and top-venue publications is the thing visitors should remember; neither half alone is the story.

## Operating Context

- Visitors usually land from a link (CV, email signature, GitHub profile README, paper author page, LinkedIn) and scan rather than read top to bottom.
- Desktop for academic/recruiting review; mobile when opened from a message or social link.
- The site is a single page structured like a book: a table of contents on the left, clicking an entry scrolls to that chapter.

## Capabilities and Constraints

- Static site built with Astro, deployed to GitHub Pages at `https://nguyentheminhduc2305.github.io` via GitHub Actions on push to `main`.
- All content is data-driven from `src/data/*.ts` (profile, experience, achievements, publications, projects); the table of contents is generated from the same data.
- **Language: English only.**
- Chapter order (confirmed by the user): About → Work Experience → Research Experience → Achievements → Publications → Projects.
- Research interests: Computer Vision, Vision-Language Models, World Models, Reinforcement Learning, Test-Time Adaptation, Medical AI.
- Undecided / not yet provided: further Work Experience entries, Research Experience and Projects content (currently placeholders in `src/data/experience.ts` and `src/data/projects.ts`).

## Brand Commitments

- Name: **Nguyen The Minh Duc**. Author-name variants in papers: "The Minh Duc Nguyen", "Duc Nguyen The Minh" (highlighted in author lists).
- Role line: **AI Engineer & AI Researcher**.
- Bio is written as separate paragraphs: one for the engineer role, one for the researcher role.
- **Black theme** (user requirement).
- **Single-page "book" layout** with a left-hand table of contents (user requirement).

## Evidence on Hand

Publications (with method figures in `src/assets/publications/`):

- *Dual Strategies for Test-Time Adaptation* – CVPR Findings 2026 – arXiv 2604.17542.
- *MMAP: A Multi-Magnification and Prototype-Aware Architecture for Predicting Spatial Gene Expression* – PRICAI 2025, **Best Paper Award** – arXiv 2510.11344, DOI 10.1007/978-981-95-7084-3_24.
- *Toward a Vision-Language Foundation Model for Medical Data: Multimodal Dataset and Benchmarks for Vietnamese PET/CT Report Generation* – NeurIPS 2025 Datasets & Benchmarks – arXiv 2509.24739, code at github.com/AIoT-Lab-BKAI/ViPET-ReportGen.

Achievements: Runner-up Zalo AI Challenge 2026, DataMate track (solo, team DUCNTM; source: Znews, challenge.zalo.ai); Best Paper Award PRICAI 2025; Champion FPT AI Open Hackathon 2025 (team AI4LIFE-ViMed-AI, medical imaging diagnostic model; organised by FPT and NVIDIA; source: FPT Cloud on Facebook); Top 7 BKAI Hackathon 2023 (Track OCR); HUST scholarship for top 4 students with highest GPA (2022, 2023); Most Favourite Team FTU Economy Hackathon 2021.

Work experience: AI Engineer at Educa, Apr 2025 – present; Research Assistant at AI4LIFE (HUST), Oct 2024 – Apr 2025; intern at Mascom, Mar 2024 – Sep 2024, built a fraud detection system for ID card images.

Contact: email `nguyentheminhduc23052002@gmail.com`, GitHub `NguyenTheMinhDuc2305`, LinkedIn (URL to be provided).

**Absent – must not be fabricated:** profile photo, CV PDF, Google Scholar profile, work entries beyond Mascom, AI4LIFE and Educa, research experience entries, real project entries, metrics or claims about shipped products until the user supplies them.

## Product Principles

1. **Proof first.** Shipped products and top-venue papers are the headline; make them easy to find through the table of contents. (The user removed the hero highlights strip; do not reintroduce it unasked.)
2. **Every claim links to evidence.** Papers link to PDF/arXiv/DOI/code; awards and projects link to their source when available.
3. **Two audiences, one page.** Academic and industry readers must both find what they need without a separate path; neither is treated as secondary.
4. **Fast to grasp, easy to contact.** Clear structure and an always-reachable email beat decoration.
5. **Only real content ships.** Placeholder sections are hidden or completed before they reach visitors.
