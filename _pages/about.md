---
permalink: /
title: "Research"
title_id: research
author_profile: true
friend:
  name: "Tianyi Zhang (张天翊)"
  url: "https://a4444z.github.io/"
redirect_from:
  - /about/
  - /about.html
---

😊 Hi, I am Ziyi Yang, a Ph.D. candidate in Organic Chemistry at Tsinghua University. My work lies at the intersection of computational protein design and chemical protein synthesis, with the goal of designing and synthesizing functional proteins, including therapeutics, catalysts, materials, and more, that ***go beyond what evolution on Earth has explored***.

I have a background in chemical biology and chemical protein synthesis. Since 2023, I have worked in the [Lei Liu group](http://www.liulab-tsinghua.com) at the Department of Chemistry, Tsinghua University, where I have focused on developing new chemical reactions and strategies to enable the total synthesis of larger and more diverse proteins.

As our synthetic capabilities continue to grow rapidly, one fundamental question remains: *Where is the place where chemical protein synthesis exhibits its power?* Given that biological technologies such as recombinant expression can already produce most existing proteins, chemical synthesis is most compelling when it enables access to **noncanonical proteins** that cannot be produced by biological systems. These include proteins with precise post-translational modifications, artificial functional groups, or noncanonical amino acids, namely, proteins that go beyond the 20 amino acids selected by evolution.

For natural proteins, evolution has already provided clues about which sequences are foldable and functional, making the synthetic targets relatively clear. For noncanonical proteins, however, we do not yet have such guidance. We may say that chemical synthesis gives us the possibility to “*create a new nature beside the old*” — to borrow R. B. Woodward’s phrase — but we can only do so if we have a blueprint that tells us what to synthesize.

The emergence of AI offers an opportunity to transfer knowledge from natural proteins and small molecules to the prediction and design of noncanonical proteins. Therefore, since April 2025, I have started exploring computational methods for noncanonical amino acid protein design.

My previous research has focused on synthetic data and representation learning at peptide-level where the folding problem is relatively simple. I am currently working on designing larger proteins or protein systems including ncAAs, glycans, nucleic acids, small molecules and so on. I think my research interest is related to some long-term scientific questions, such as:

* (1) Can we solve the general folding problem: predicting the folded structures of macromolecules beyond proteins?
* (2) Are there more folding motifs in the universe if we introduce ncAAs in the protein alphabet?
* (3) Do valuable functional molecules actually exist beyond the chemical space adopted by Earth lives?

With the power of AI and chemical protein synthesis, I believe we can begin to answer these questions.

## Publications {#publications}

{% assign papers = site.publications | sort: "date" | reverse %}
{% assign lead_papers = papers | where: "first_or_cofirst", true %}
<div class="publication-section">
  <div class="publication-filter" role="radiogroup" aria-label="Filter publications by authorship">
    <label>
      <input type="radio" name="publication-filter" value="lead" aria-controls="publication-list" autocomplete="off" checked>
      First / Co-first ({{ lead_papers.size }})
    </label>
    <label>
      <input type="radio" name="publication-filter" value="all" aria-controls="publication-list" autocomplete="off">
      All ({{ papers.size }})
    </label>
  </div>
  <div class="publication-key"><sup>†</sup> Co-first authors (equal contribution). &nbsp; <sup>*</sup> Corresponding author.</div>
  <ul id="publication-list" class="publication-list">
{% for paper in papers %}
  <li{% unless paper.first_or_cofirst %} class="publication-list__additional"{% endunless %}>
    {% if paper.field == "AI" %}
      <i class="publication-list__icon fa-solid fa-microchip" role="img" aria-label="AI" title="AI"></i>
    {% elsif paper.field == "Chemistry" %}
      <i class="publication-list__icon fa-solid fa-flask" role="img" aria-label="Chemistry" title="Chemistry"></i>
    {% endif %}
    <div>
      <a class="publication-list__title" href="{{ paper.paperurl | default: paper.url | escape }}">{{ paper.title | escape }}</a>
      <span class="publication-list__venue">{{ paper.venue | escape }} {{ paper.date | date: "%Y" }}</span>
    </div>
    <div class="publication-list__authors">
      {% assign authors = paper.authors | split: ", " %}
      {% for author in authors %}
        <span>{{ author
          | escape
          | replace: "Ziyi Yang", "<strong>Ziyi Yang</strong>"
          | replace: "†", '<sup title="Co-first author">†</sup>'
          | replace: "*", '<sup title="Corresponding author">*</sup>' }}</span>{% unless forloop.last %},{% endunless %}
      {% endfor %}
    </div>
    {% if paper.codeurl %}<a class="publication-list__resource" href="{{ paper.codeurl }}">Code</a>{% endif %}
    {% if paper.dataurl %}<a class="publication-list__resource" href="{{ paper.dataurl }}">Dataset</a>{% endif %}
  </li>
{% endfor %}
  </ul>
</div>

## Experience

{% include timeline.html entries=site.data.timeline.experience %}

## Education

{% include timeline.html entries=site.data.timeline.education %}

## Contact

I am happy to chat about something new.

Email: [yang-zy19@outlook.com](mailto:yang-zy19@outlook.com)
[yangzy23@mails.tsinghua.edu.cn](mailto:yangzy23@mails.tsinghua.edu.cn)
