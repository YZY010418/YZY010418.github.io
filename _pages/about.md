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

Here is a more detailed summary of my research.

## Computational protein design

* **Peptide Binder Design.**

  * **Cyclic Peptide Design.** I built two large-scale peptide–receptor complex structure datasets, CPSea and CPSea2, based on the idea of (i) mimicking inter-chain interactions with intra-protein interfaces and (ii) decompose cyclic peptides into a linear peptide and a capping structure. These synthetic data supports model scaling for cyclic peptide binder design.
    CPSea1 has been accepted to NeurIPS 2025, and CPSea2 has been accepted to NeurIPS 2026. [CPSea repo](https://github.com/YZY010418/CPSea), [CPSea2 repo](https://github.com/YZY010418/CPSea2)

  * **Mirror-image Peptide Binders.** I developed a method to encode chirality into axial vectors or pseudoscalars to achieve chirality control and cross-chirality generalization. This enables the design of mirror-image peptide binders that show better stability and lower immunogenicity. This work has been accepted to ICML 2026. [PepMirror repo](https://github.com/YZY010418/PepMirror)

  * **NCAA Peptide Binders.** I am working on a method to design peptide binders with unlimited by controllable types of ncAA.

* **Protein Design.**

  I am currently mainly working on applying new algorithms on protein design where ncAAs play important roles in there folding. I hope more results can be released soon!

## Chemical protein synthesis

* **Protein Segment Ligation.**  I spent my first two years of PhD mainly on using split intein systems for the total synthesis of ultra-large proteins (>100 kDa). The manuscript is under preparation.

* **Protein Folding.** I studied how glycosylation can suppress aggregation during folding and enable the synthesis of proteins that are otherwise difficult to fold. These work were done when I was an undergraduate. I participated in [a paper](https://onlinelibrary.wiley.com/doi/abs/10.1002/anie.202313640) about this strategy.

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
