---
layout: about
title: about
permalink: /
subtitle: <strong>AI scientist</strong> @ Zoom Healthcare Team <br> <strong>Ph.D. candidate</strong> in <a href='https://cse.umn.edu/ece'>Electrical and Computer Engineering</a> at the <a href='https://twin-cities.umn.edu/'>University of Minnesota, Twin Cities</a> <br> <i class='fa-solid fa-award' aria-hidden='true'></i> <a href='https://cse.umn.edu/ece/feature-stories/spotlight-doctoral-dissertation-fellow-zaifu-zhan'>2026–2027 Doctoral Dissertation Fellowship (DDF)</a>

profile:
  align: left
  image: ZZF.jpg
  image_circular: true # crops the image to make it circular
  more_info: >
    <p class="email-contact"><span id="email">zaifushiwo[at]gmail[dot]com</span>
      <button type="button" class="email-copy" onclick="copyEmail(this)" title="Copy email address" aria-label="Copy email address">
        <svg class="copy-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="8" y="3" width="13" height="16" rx="2.5"></rect>
          <path d="M4 7v13a2 2 0 0 0 2 2h10"></path>
        </svg>
        <i class="fa-solid fa-check copied-icon" aria-hidden="true" hidden></i>
      </button>
      <span class="email-copy-status" role="status" aria-live="polite"></span>
    </p>
    <script>
      async function copyEmail(button) {
        const status = button.parentElement.querySelector('.email-copy-status');
        button.disabled = true;
        try {
          await navigator.clipboard.writeText('zaifushiwo@gmail.com');
          button.querySelector('.copy-icon').setAttribute('hidden', '');
          button.querySelector('.copied-icon').removeAttribute('hidden');
          status.textContent = 'Copied!';
        } catch (err) {
          status.textContent = 'Copy failed. Email: zaifushiwo@gmail.com';
        }
        setTimeout(() => {
          button.querySelector('.copy-icon').removeAttribute('hidden');
          button.querySelector('.copied-icon').setAttribute('hidden', '');
          status.textContent = '';
          button.disabled = false;
        }, 2500);
      }
    </script>


news: true # includes a list of news items
selected_papers: false # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page
---

<div class="profile-intro">
  <p style="margin-bottom: 0;"><strong>My recent experience:</strong></p>
  <ul style="display: flow-root; padding-left: 2.5rem;">
    <li><strong>Dec 2026–present:</strong> AI Scientist, Zoom.</li>
    <li><strong>Summer 2026:</strong> AI Research Intern, Zoom.</li>
    <li><strong>Summer 2025:</strong> AI Research Intern, Atlassian.</li>
    <li><strong>2021–2026:</strong> Ph.D. in Electrical Engineering, University of Minnesota.
      <span style="display: block; margin-left: 1rem;">Advisor: <a href="https://med.umn.edu/bio/rui-zhang">Prof. Rui Zhang</a>, <a href="https://ruizhang.umn.edu/">Zhang Research Group</a>.</span>
    </li>
    <li><strong>2018–2021:</strong> M.Eng. in Electrical Engineering, <a href="https://www.tsinghua.edu.cn/en/">Tsinghua University</a>.</li>
    <li><strong>2014–2018:</strong> B.Sc. in Electrical Engineering, <a href="http://en.njtu.edu.cn/">Beijing Jiaotong University</a>.</li>
  </ul>
</div>

<!-- profile-intro-end -->

<strong>Research Interests</strong>: I am passionate about machine learning, natural language processing and computer vision. I enjoy appling state-of-the-art techniques to tackle real-world problems. Through my work, I aim to develop innovative tools and solutions that empower industries and advance scientific knowledge.
Let’s connect and explore how we can collaborate! 😊 

<details class="profile-details">
<summary>
  <svg class="details-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
  <span>Skills</span>
</summary>
<div class="profile-details-content">
Programming: <em>Python(Proficient), MATLAB(Proficient), SQL, R, C/C++, Java </em><br> 
Frameworks: <em>PyTorch, TensorFlow, Scikit-learn, Hugging Face, vLLM </em><br> 
Math: <em>Linear Algebra, Probability & Statistics, Convex and integer optimization, Common ML Algorithms, DL basics </em> <br> 
Data Processing: <em>Pandas, NumPy, Data Cleaning, Data Visualization (Matplotlib, Seaborn) </em><br> 
Others: <em>Linux Bash, Shell, Git, GitHub, Slurm, LaTeX, Processing, Jupyter </em><br>
</div>
</details>


<details class="profile-details">
<summary>
  <svg class="details-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
  <span>Reviewer Service</span>
</summary>
<div class="profile-details-content">
{% include reviewer_journals.liquid %}
<strong>Conference</strong>: <em>AMIA Annual Symposium'25, ACL-SRW'25, ICNLSP'25 (Program Committee), ACL'25, Amplify Informatics Conference'26, IEEE ICHI'26, AMIA Annual Symposium'26, ICNLSP'26, AAAI'27 </em> <br> 
</div>
</details>
