---
layout: academic
permalink: /
title: "About"
description: "Kangxian Xie is a Computer Science Ph.D. student at the University at Buffalo, working on medical AI, surgical robotics, and embodied intelligence."
redirect_from:
  - /about/
  - /about.html
---
<article class="about-page">
  <header class="profile-heading">
    <h1><strong>Kangxian</strong> Xie</h1>
    <p>Ph.D. Student @ <a href="https://www.buffalo.edu/">University at Buffalo</a> · Medical AI &amp; Surgical Robotics</p>
  </header>
  <aside class="profile">
    <img src="{{ '/images/profile.jpeg' | relative_url }}" alt="Portrait of Kangxian Xie" width="789" height="1218" fetchpriority="high">
    <div class="profile-contact"><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a><p>Computer Science and Engineering<br>University at Buffalo, SUNY<br>Buffalo, New York</p></div>
  </aside>
  <div class="biography">
    <p>I am a third-year Ph.D. student in Computer Science at the <a href="https://www.buffalo.edu/">University at Buffalo, SUNY</a>, advised by <a href="https://engineering.buffalo.edu/computer-science-engineering/people/faculty-directory/full-time.host.html/content/shared/engineering/computer-science-engineering/profiles/faculty/ladder/gao-mingchen.detail.html">Prof. Mingchen Gao</a>.</p>
    <p>My research brings together <strong>medical image analysis, 3D anatomical modeling, and language-guided interaction</strong>. I study how AI can understand anatomy and support clinicians, including refining 3D medical segmentations through verbal instructions.</p>
    <p>My long-term goal is to develop <strong>embodied intelligence for surgical robotics</strong>: connecting surgical scene understanding, reasoning, and physical action so that robots can learn surgical skills and collaborate with surgeons.</p>
    <p>Before UB, I worked with <a href="https://donglaiw.github.io/">Prof. Donglai Wei</a>, <a href="https://siyuhuang.github.io/">Dr. Siyu Huang</a>, and <a href="https://jiancheng-yang.com/">Dr. Jiancheng Yang</a>, and began my medical imaging research at the <a href="https://sites.bu.edu/bil/">Bio-Imaging &amp; Informatics Lab at Boston University</a>. I received my M.S. in Computer Science from Boston University and B.S. in Math and Computer Science from UC San Diego. I am originally from Zhuhai, China.</p>
    <section class="interests" id="research" aria-labelledby="interests-title">
      <h2 id="interests-title">Research interests</h2>
      <ul><li>Surgical robotics and embodied intelligence</li><li>Surgical scene understanding</li><li>3D medical image analysis and anatomical modeling</li><li>Language-guided medical AI</li></ul>
    </section>
  </div>
  <section class="news-section" aria-labelledby="news-title">
    <h2 id="news-title">News</h2>
    <ul class="news-list">
      <li><time datetime="2026-05">May 2026</time><span><a href="{{ '/publication/2026-refining-3d-medical-segmentation-verbal-instruction' | relative_url }}">CoWTalk</a> received early acceptance at <strong>MICCAI 2026</strong>.</span></li>
      <li><time datetime="2025-12">Dec 2025</time><span>Our work on template-guided pulmonary segment reconstruction was accepted by <strong>Medical Image Analysis</strong>.</span></li>
      <li><time datetime="2025-08">Aug 2025</time><span>I advanced to Ph.D. candidacy at the University at Buffalo.</span></li>
      <li><time datetime="2024-10">Oct 2024</time><span>Our work on anatomical labeling of pulmonary trees was accepted by <strong>Medical Image Analysis</strong>.</span></li>
      <li><time datetime="2024-09">Sep 2024</time><span>I joined UB as a Ph.D. student and teaching assistant.</span></li>
    </ul>
  </section>
  <section class="publications-section" aria-labelledby="publications-title">
    <h2 id="publications-title"><a href="{{ '/publications/' | relative_url }}">Selected publications</a></h2>
    {% assign papers = site.publications | sort: 'date' | reverse %}
    {% for paper in papers limit: 4 %}{% include publication-entry.html paper=paper %}{% endfor %}
    <a class="all-publications" href="{{ '/publications/' | relative_url }}">All publications →</a>
  </section>
</article>
