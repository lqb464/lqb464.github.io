/**
 * Beyond Data / Field Notes Template Entries
 * ---------------------------------------------------------------------------
 * Personal notes outside code & benchmarks. Replace or add entries here and
 * drop personal images into assets/ whenever you are ready.
 */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.fieldNotes = [
  {
    id: 'field-note-01',
    eyebrow: 'Field note 01',
    tag: 'Competition / Mathematical Modeling',
    title: 'Modeling under pressure — SCUDEM IX 2024',
    paragraphs: [
      'Competitive mathematical modeling strips away the illusion that an accurate answer starts with a complex model. During SCUDEM IX, our team had to formulate a differential-equation system for long-term cadmium bioaccumulation across human organs with limited time and incomplete biological parameters.',
      'Working through coupled compartments forced clarity on assumptions, sensitivity analysis, and physical plausibility—lessons that carry directly into how I now design temporal validation splits and calibration checks in machine learning.'
    ],
    image: 'assets/note-modeling.svg',
    imageAlt: 'Differential equation curves for cadmium bioaccumulation across organ compartments',
    caption: 'Meritorious Award (Top Tier among 52 global teams in Topic A, SIMIODE SCUDEM IX).'
  },
  {
    id: 'field-note-02',
    eyebrow: 'Field note 02 · Template Slot',
    tag: 'Process / Reproducible Lab',
    title: 'Notes from the lab [Sample Template Entry]',
    paragraphs: [
      'This second section is a sample template slot for personal reflections, conference photos, volunteer stories (such as the Green Summer campaign), or project retrospectives.',
      'When you are ready to publish this site, replace assets/note-lab.svg with a personal photo and edit data/fieldNotes.js.'
    ],
    image: 'assets/note-lab.svg',
    imageAlt: 'Reproducible ML experiment workstation template illustration',
    caption: 'Template placeholder — customize text and imagery in data/fieldNotes.js.'
  }
];
