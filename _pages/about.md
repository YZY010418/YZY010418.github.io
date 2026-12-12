---
permalink: /
title: "About Me"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

😊 Hi, I am Ziyi Yang, a Ph.D. candidate in Organic Chemistry at Tsinghua University. My work lies at the intersection of computational protein design and chemical protein synthesis, with the goal of designing and synthesizing functional proteins, including therapeutics, catalysts, materials, and more, that ***go beyond what evolution on Earth has explored***.

[Research]({{ "/research/" | relative_url }}){: #research .btn .btn--primary}
[Download CV](/files/CV_Ziyi_Yang.pdf){: .btn}
[GitHub](https://github.com/YZY010418){: .btn}

## Selected Publications {#publications}

<ul class="publication-list">
{% assign papers = site.publications | sort: "date" | reverse %}
{% for paper in papers %}
  <li>
    <div class="publication-list__venue">{{ paper.venue | escape }} <span>{{ paper.date | date: "%Y" }}</span></div>
    <div>
      <a class="publication-list__title" href="{{ paper.paperurl | default: paper.url | escape }}">{{ paper.title | escape }}</a>
      <div class="publication-list__authors">{{ paper.authors_short | escape | replace: "Ziyi Yang", "<strong>Ziyi Yang</strong>" }}</div>
      {% if paper.codeurl %}<a class="publication-list__resource" href="{{ paper.codeurl }}">Code</a>{% endif %}
      {% if paper.dataurl %}<a class="publication-list__resource" href="{{ paper.dataurl }}">Dataset</a>{% endif %}
    </div>
  </li>
{% endfor %}
</ul>

## Experience

* **LigIT.AI**, Intern, 2026.07–present.
* **Yanyan Lan Lab, Institute for AI Industry Research (AIR), Tsinghua University**, Intern, protein design with synthetic data and generative models, 2025.03–present.
* **ByteDance AI Drug Discovery**, Intern, peptide drug design, 2026.04–2026.06.
* **Jishen Zheng Lab, University of Science and Technology of China**, Summer visitor, directed evolution of split inteins via phage display, 2023.06–2023.07.
* **Peilong Lu Lab, Westlake University**, Summer visitor, mirror-image peptide binder design via the RIF pipeline, 2022.07–2023.08.

## Education

* **Ph.D. in Organic Chemistry**, Tsinghua University, 2023–present. Expected graduation: June 2028.
* **B.S. in Chemical Biology**, Tsinghua University, 2019–2023.

## Contact

I am happy to chat about something new.

Email: [yang-zy19@outlook.com](mailto:yang-zy19@outlook.com)
[yangzy23@mails.tsinghua.edu.cn](mailto:yangzy23@mails.tsinghua.edu.cn)
