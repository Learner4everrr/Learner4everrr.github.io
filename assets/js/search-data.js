// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-start-developing-my-personal-webpage-sparkles-smile",
          title: 'Start developing my personal webpage :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-released-a-pre-print-version-of-paper-towards-better-multi-task-learning-a-framework-for-optimizing-dataset-combinations-in-large-language-models",
          title: 'Released a pre-print version of paper: Towards Better Multi-task Learning: A Framework for...',
          description: "",
          section: "News",},{id: "news-paper-ramie-retrieval-augmented-multi-task-information-extraction-with-large-language-models-on-dietary-supplements-was-accepted-to-jamia-exciting",
          title: 'Paper “RAMIE: Retrieval-Augmented Multi-task Information Extraction with Large Language Models on Dietary Supplements”...',
          description: "",
          section: "News",},{id: "news-ramie-retrieval-augmented-multi-task-information-extraction-with-large-language-models-on-dietary-supplements-was-published-in-jamia",
          title: '“RAMIE: Retrieval-Augmented Multi-task Information Extraction with Large Language Models on Dietary Supplements” was...',
          description: "",
          section: "News",},{id: "news-one-paper-was-accepted-by-journal-of-biomedical-informatics-if-4-5-peer-towards-reliable-and-efficient-inference-via-patience-based-early-exiting-with-rejection",
          title: 'One paper was accepted by Journal of Biomedical Informatics (If=4.5): “PEER: Towards reliable...',
          description: "",
          section: "News",},{id: "news-the-paper-towards-better-multi-task-learning-a-framework-for-optimizing-dataset-combinations-in-large-language-models-was-accepted-to-naacl-2025",
          title: 'The paper Towards Better Multi-task Learning: A Framework for Optimizing Dataset Combinations in...',
          description: "",
          section: "News",},{id: "news-i-collaborated-on-the-paper-benchmarking-of-large-language-models-for-the-dental-admission-test-which-was-published-in-the-science-partner-journal-health-data-science",
          title: 'I collaborated on the paper Benchmarking of Large Language Models for the Dental...',
          description: "",
          section: "News",},{id: "news-the-preprint-of-our-paper-mmrag-multi-mode-retrieval-augmented-generation-with-large-language-models-for-biomedical-in-context-learning-is-available-on-arxiv-and-has-been-submitted-to-jamia",
          title: 'The preprint of our paper MMRAG: Multi-Mode Retrieval-Augmented Generation with Large Language Models...',
          description: "",
          section: "News",},{id: "news-the-preprint-of-our-paper-epee-towards-efficient-and-effective-foundation-models-in-biomedicine-is-available-on-arxiv",
          title: 'The preprint of our paper EPEE: Towards Efficient and Effective Foundation Models in...',
          description: "",
          section: "News",},{id: "news-just-received-the-offer-i-will-be-join-atlassian-in-this-coming-summer-as-an-ai-research-intern-see-my-linkedin-post",
          title: 'Just received the offer!!! I will be join Atlassian in this coming summer...',
          description: "",
          section: "News",},{id: "news-i-attended-the-naacl-conference-and-did-a-poster-presentation-for-my-accepted-paper",
          title: 'I attended the NAACL conference and did a poster presentation for my accepted...',
          description: "",
          section: "News",},{id: "news-a-paper-i-co-authored-was-accepted-to-acl-main-conference",
          title: 'A paper I co-authored was accepted to ACL Main Conference.',
          description: "",
          section: "News",},{id: "news-a-review-paper-i-co-authored-was-accepted-to-npj-artificial-intelligence",
          title: 'A review paper I co-authored was accepted to npj Artificial Intelligence.',
          description: "",
          section: "News",},{id: "news-i-accepted-to-be-a-reviewer-for-acl-srw-2025",
          title: 'I accepted to be a reviewer for ACL-SRW 2025.',
          description: "",
          section: "News",},{id: "news-my-paper-was-accepted-to-amia-2025-annual-symposium",
          title: 'My paper was accepted to AMIA 2025 Annual Symposium.',
          description: "",
          section: "News",},{id: "news-mmrag-paper-was-accepted-to-jamia-happy",
          title: 'MMRAG paper was accepted to JAMIA. Happy!',
          description: "",
          section: "News",},{id: "news-i-accepted-to-ba-a-reviewer-for-applied-artificial-intelligence",
          title: 'I accepted to ba a reviewer for Applied Artificial Intelligence.',
          description: "",
          section: "News",},{id: "news-a-review-paper-mitigating-ethical-issues-for-large-language-models-in-oncology-a-systematic-review-i-co-authored-just-got-published-in-jco-clinical-cancer-informatics",
          title: 'A review paper “Mitigating Ethical Issues for Large Language Models in Oncology: A...',
          description: "",
          section: "News",},{id: "news-a-paper-i-co-authored-has-been-accepted-by-npj-digital-medicine-if-15-1-uncertainty-aware-large-language-models-for-explainable-disease-diagnosis",
          title: 'A paper I co-authored has been accepted by npj Digital Medicine (If=15.1): “Uncertainty-Aware...',
          description: "",
          section: "News",},{id: "news-a-paper-i-co-authored-has-been-accepted-by-science-advance-if-12-5-benchmarking-retrieval-augmented-large-language-models-in-biomedical-nlp-application-robustness-and-self-awareness-after-over-one-year-review-process-and-two-revisions",
          title: 'A paper I co-authored has been accepted by Science Advance (If=12.5): “Benchmarking Retrieval-Augmented...',
          description: "",
          section: "News",},{id: "news-i-attended-the-amia-2025-annual-symposium-at-atlanta-and-did-an-oral-presentation-for-my-paper-improving-electronic-health-record-processing-of-large-language-models-via-retrieval-augmented-generation-a-case-study-on-dietary-supplements",
          title: 'I attended the AMIA 2025 Annual Symposium at Atlanta, and did an oral...',
          description: "",
          section: "News",},{id: "news-a-paper-i-co-authored-has-been-accepted-by-npj-digital-medicine-if-15-1-automating-expert-level-medical-reasoning-evaluation-of-large-language-models",
          title: 'A paper I co-authored has been accepted by npj Digital Medicine (If=15.1): “Automating...',
          description: "",
          section: "News",},{id: "news-one-paper-was-accepted-by-journal-of-biomedical-informatics-if-4-5-peer-towards-reliable-and-efficient-inference-via-patience-based-early-exiting-with-rejection",
          title: 'One paper was accepted by Journal of Biomedical Informatics (If=4.5): “PEER: Towards reliable...',
          description: "",
          section: "News",},{id: "news-a-paper-i-co-authored-has-been-accepted-by-npj-digital-medicine-if-15-1-cancerllm-a-large-language-model-in-cancer-domain",
          title: 'A paper I co-authored has been accepted by npj Digital Medicine (If=15.1): “CancerLLM:...',
          description: "",
          section: "News",},{id: "news-i-was-invited-by-journal-of-the-american-medical-informatics-association-to-write-a-letter-in-response-to-my-previous-mmrag-paper-now-the-letter-is-available-letter-to-the-editor-in-response-to-optimizing-example-selection-in-retrieval-augmented-biomedical-in-context-learning-reflections-on-the-mmrag-study",
          title: 'I was invited by Journal of the American Medical Informatics Association to write...',
          description: "",
          section: "News",},{id: "news-my-paper-epee-towards-efficient-and-effective-foundation-models-in-biomedicine-was-accepted-by-npj-health-systems",
          title: 'My paper EPEE: towards efficient and effective foundation models in biomedicine was accepted...',
          description: "",
          section: "News",},{id: "news-i-am-happy-to-announce-that-i-will-be-joining-zoom-company-in-summer-2026-as-ai-research-intern-for-12-weeks-so-exciting",
          title: 'I am happy to announce that I will be joining Zoom Company in...',
          description: "",
          section: "News",},{id: "news-one-paper-retrieval-augmented-in-context-learning-for-multimodal-large-language-models-in-disease-classification-just-got-accepted-at-journal-of-biomedical-informatics",
          title: 'One paper Retrieval-augmented in-context learning for multimodal large language models in disease classification...',
          description: "",
          section: "News",},{id: "news-one-paper-let-large-language-models-judge-each-other-multi-agent-peer-reviewed-reasoning-for-medical-question-answering-just-got-accepted-at-journal-of-the-american-medical-informatics-association",
          title: 'One paper Let large language models judge each other: multi-agent peer-reviewed reasoning for...',
          description: "",
          section: "News",},{id: "news-one-long-paper-one-short-paper-and-one-workshop-paper-were-accepted-by-ichi-2026-distilling-gpt-4o-to-enhance-medical-reasoning-in-small-language-models-oral-can-large-language-models-self-correct-in-medical-question-answering-an-exploratory-study-poster-an-underexplored-frontier-large-language-models-for-rare-disease-patient-education-and-communication-a-scoping-review-workshop-oral",
          title: 'One long paper, one short paper and one workshop paper were accepted by...',
          description: "",
          section: "News",},{id: "news-i-m-excited-to-share-that-i-ve-been-selected-as-a-recipient-of-the-2026-27-doctoral-dissertation-fellowship-at-the-university-of-minnesota-grateful-for-the-support-and-recognition-and-looking-forward-to-focusing-on-my-dissertation-work-in-the-coming-year",
          title: 'I’m excited to share that I’ve been selected as a recipient of the...',
          description: "",
          section: "News",},{id: "news-my-co-authored-review-paper-deep-learning-enabled-decision-support-systems-in-epilepsy-surgery-a-scoping-review-just-got-accepted-at-npj-health-systems",
          title: 'My co-authored review paper “Deep learning enabled decision support systems in epilepsy surgery...',
          description: "",
          section: "News",},{id: "news-my-paper-to-reason-or-not-to-selective-chain-of-thought-in-medical-question-answering-just-got-accepted-at-amia-2026-annual-symposium",
          title: 'My paper “To Reason or Not to: Selective Chain-of-Thought in Medical Question Answering”...',
          description: "",
          section: "News",},{id: "news-two-papers-were-accepted-by-kdd-2026-ai4sciences-track-salient-q-a-saliency-guided-vision-language-framework-for-medical-image-de-identification-completing-multimodal-biomedical-knowledge-graphs-with-schema-aware-modality-imputation-and-alignment",
          title: 'Two papers were accepted by KDD 2026 AI4Sciences Track: Salient-Q: A Saliency-Guided Vision-Language...',
          description: "",
          section: "News",},{id: "news-one-paper-was-accepted-by-jamia-paper-title-is-benchmarking-information-extraction-of-physical-activity-from-electronic-health-record-with-large-language-models-an-nlp-pipeline-and-comparative-evaluation",
          title: 'One paper was accepted by JAMIA. Paper title is “Benchmarking Information Extraction of...',
          description: "",
          section: "News",},{id: "news-one-paper-chestphenot-deployable-auditable-label-status-evidence-extraction-from-radiology-reports-was-accepted-by-ieee-healthcom-26",
          title: 'One paper ChestPheNoT: Deployable, Auditable Label-Status-Evidence Extraction from Radiology Reports was accepted by...',
          description: "",
          section: "News",},{id: "news-one-paper-improving-latent-reasoning-in-llms-via-soft-concept-mixing-was-accepted-by-emnlp-main-2026",
          title: 'One paper Improving Latent Reasoning in LLMs via Soft Concept Mixing was accepted...',
          description: "",
          section: "News",},{id: "news-one-paper-quantized-large-language-models-in-biomedical-natural-language-processing-evaluation-and-recommendation-was-accepted-by-npj-health-systems",
          title: 'One paper Quantized Large Language Models in Biomedical Natural Language Processing: Evaluation and...',
          description: "",
          section: "News",},{id: "news-one-paper-medsr-aligning-language-models-to-reason-and-search-for-medical-question-answering-with-group-relative-policy-optimization-was-accepted-by-psb-2027",
          title: 'One paper MedSR: Aligning Language Models to Reason and Search for Medical Question...',
          description: "",
          section: "News",},{id: "news-one-paper-large-language-models-for-digital-mental-health-an-hci-centered-scoping-review-was-accepted-by-npj-dm-if-18",
          title: 'One paper Large language models for digital mental health: An HCI-centered scoping review...',
          description: "",
          section: "News",},{id: "news-one-paper-early-epilepsy-detection-from-electronic-health-records-with-large-language-models-was-accepted-by-npj-dm-if-18",
          title: 'One paper Early Epilepsy Detection from Electronic Health Records with Large Language Models...',
          description: "",
          section: "News",},{id: "news-one-paper-mixture-of-experts-in-medical-foundation-models-a-scoping-review-was-accepted-by-jamia-if-7-1",
          title: 'One paper Mixture-of-experts in medical foundation models: a scoping review was accepted by...',
          description: "",
          section: "News",},{id: "news-one-paper-stability-and-robustness-of-continual-learning-in-biomedical-language-models-was-accepted-by-npj-ai",
          title: 'One paper Stability and Robustness of Continual Learning in Biomedical Language Models was...',
          description: "",
          section: "News",},{id: "news-one-paper-efficient-large-language-models-in-biomedicine-a-scoping-review-of-techniques-applications-and-clinical-deployment-was-accepted-by-npj-digital-medicine-if-18",
          title: 'One paper Efficient large language models in biomedicine: a scoping review of techniques,...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%7A%61%69%66%75%73%68%69%77%6F@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=FCTDJ84AAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/zaifu-zhan-b83917271", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Learner4everrr", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
