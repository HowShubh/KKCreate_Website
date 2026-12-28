// Public corrections log for /video-resources/corrections.
//
// Source of truth today is this file: the entries are transcribed from the
// internal "Corrections 2.0" review doc, rewritten for a public audience.
// Three things from that doc are deliberately NOT carried over, because this
// page is read by strangers and the doc is read by the team:
//   * who made the error (the doc names the writer/producer/editor),
//   * internal links (Google Docs research, frame.io cuts) — they 404 for
//     everyone outside the company and leak unpublished research,
//   * settlement amounts, legal threats, and disputes involving a named
//     private individual.
// Keep that line when adding entries. What belongs here is what we got
// wrong, how we know, and what we did about it.
//
// If this list outgrows a hand-maintained file, the shape below is flat and
// serialisable, so a Sanity `correction` document type can drop straight in
// behind getCorrections() the way /careers reads jobOpening.

/** Where a correction report should go. */
export const CORRECTIONS_EMAIL = "kkcreate.mate@gmail.com";

/** The year the log starts — everything published after this is reviewed. */
export const CORRECTIONS_SINCE = 2024;

export const CORRECTION_TYPES = [
  "Research",
  "Writing",
  "Visual",
  "Editorial",
  "Copyright",
] as const;

export type CorrectionType = (typeof CORRECTION_TYPES)[number];

/**
 * What has happened to the video since. "No change" is a real outcome and
 * stays on the page — a log that only lists the tidy endings isn't a log.
 */
export type CorrectionStatus =
  | "Corrected"
  | "Removed"
  | "Under review"
  | "No change";

export type CorrectionSource = { label: string; href: string };

export type Correction = {
  id: string;
  /** Video or reel title, as published. */
  title: string;
  /** Public link to the video. Omitted where it has been taken down. */
  url?: string;
  format: "Long form" | "Short form";
  channel: "KK Create" | "Learn";
  type: CorrectionType;
  status: CorrectionStatus;
  /** What we got wrong. Written so it stands on its own. */
  what: string;
  /** Publicly reachable references. Internal docs never go here. */
  sources?: CorrectionSource[];
  /** What we did about it, and what changed in how we work. */
  action: string;
};

export const CORRECTIONS: Correction[] = [
  // ---------------------------------------------------------------------
  // Long form — KK Create
  // ---------------------------------------------------------------------
  {
    id: "nuclear-jadugoda",
    title: "Reality of India's Nuclear Power",
    url: "https://www.youtube.com/watch?v=-xsc_m10YX8",
    format: "Long form",
    channel: "KK Create",
    type: "Research",
    status: "Under review",
    what: "In the intro we said “Ek gaon mein teen mein se ek bachha disabled hai.” There is no official headcount of people affected by radiation around Jadugoda. The article we drew on described what reporters observed in one village, Bango. It was not a survey, and it was not about Jadugoda as a whole. We repeated the same claim in a short.",
    sources: [
      {
        label: "NewsClick: Behind India's nuclear pride, villagers weep radioactive cries",
        href: "https://www.newsclick.in/jharkhand-behind-indias-nuclear-pride-villagers-weep-radioactive-cries",
      },
      {
        label: "IPPNW: Jadugoda health survey (PDF)",
        href: "https://www.ippnw.org/wp-content/uploads/2020/07/JadugodaHealthSurvey.pdf",
      },
    ],
    action:
      "We are trimming the claim from the video. We are also moving fact-checking later in the process, so claims are re-checked after the edit is locked and not only at script stage.",
  },
  {
    id: "dharavi-most-populated",
    title:
      "Inside world's most crowded slum | Dharavi (heart-breaking experience)",
    url: "https://www.youtube.com/watch?v=rU4V46zXrQM",
    format: "Long form",
    channel: "KK Create",
    type: "Research",
    status: "Corrected",
    what: "We called Dharavi “duniya ka sabse populated aur sabse zyada aabadi wala slum”. Dharavi is the most densely populated slum, with the most people per square kilometre, but it is not the most populated. That is Orangi Town in Pakistan, with roughly 2.4 million people.",
    sources: [
      {
        label: "World Economic Forum: The world's five biggest slums",
        href: "https://www.weforum.org/stories/urban-transformation/these-are-the-worlds-five-biggest-slums/",
      },
    ],
    action:
      "A correction was added on YouTube. The line is being trimmed from the video.",
  },
  {
    id: "highest-village-title",
    title: "Inside India's HIGHEST village! (11,725 feet)",
    // Since retitled on YouTube.
    url: "https://www.youtube.com/watch?v=Xq_NR-ZZMg0",
    format: "Long form",
    channel: "KK Create",
    type: "Writing",
    status: "Corrected",
    what: "The title was wrong. The village in the video is in Ladakh. India's highest village is Komic in Spiti, Himachal Pradesh, at 15,049 feet.",
    action:
      "The title has been changed. Titles are now fact-checked before publishing, the same as the script. They were not before.",
  },
  {
    id: "amaravati-committee",
    title: "I investigated India's failed city of Rs 6,67,000 CRORES",
    url: "https://www.youtube.com/watch?v=yAlkXoqjeUI",
    format: "Long form",
    channel: "KK Create",
    type: "Research",
    status: "Under review",
    what: "Our research left out the Sivaramakrishnan Committee (2014), the expert panel the Government of India set up to advise on where and how Andhra Pradesh should build its new capital after the 2014 bifurcation. It belonged in the video.",
    sources: [
      {
        label:
          "Ministry of Home Affairs: Expert Committee report on the new capital for Andhra Pradesh (PDF)",
        href: "https://www.mha.gov.in/sites/default/files/2023-03/ExpertCommittee_CapitalAP_Final_0%5B1%5D_0%5B1%5D.pdf",
      },
    ],
    action: "Under review.",
  },
  {
    id: "chikankari-gomti",
    title: "How a ₹200000 Chikankari kurta is made!",
    url: "https://www.youtube.com/watch?v=CQJ86pejzTU",
    format: "Long form",
    channel: "KK Create",
    type: "Research",
    status: "Corrected",
    what: "We said we were standing on the Ganga. It was the Gomti. A lot of people pointed this out in the comments.",
    action: "Trimmed the same day (8:49 to 8:51).",
  },
  {
    id: "salt-desert-map",
    title: "Inside world's LARGEST salt desert!",
    // Since retitled on YouTube.
    url: "https://www.youtube.com/watch?v=TdYCKNtgnHE",
    format: "Long form",
    channel: "KK Create",
    type: "Visual",
    status: "Corrected",
    what: "The map of India shown on screen was not drawn correctly.",
    sources: [
      {
        label: "Survey of India: Political map of India",
        href: "https://surveyofindia.gov.in/pages/political-map-of-india",
      },
    ],
    action:
      "That section was trimmed from the uploaded video. Maps are now taken from the Survey of India's published political map rather than redrawn.",
  },
  {
    id: "addiction-artwork",
    title: "I Investigated India's Most Dangerous Addiction",
    // A collaboration, hosted on Traya Health's channel.
    url: "https://www.youtube.com/watch?v=akmKSPV_TKs",
    format: "Long form",
    channel: "KK Create",
    type: "Copyright",
    status: "Corrected",
    what: "We used another artist's work in the video without crediting them and without asking permission first.",
    action:
      "Resolved directly with the artist, who was paid for the work.",
  },

  // ---------------------------------------------------------------------
  // Long form — Learn
  // ---------------------------------------------------------------------
  {
    id: "ashu-ghai-spellings",
    title: "India's Most Controversial Teacher | ft. Ashu Ghai",
    url: "https://www.youtube.com/watch?v=cngGpBUviNU",
    format: "Long form",
    channel: "Learn",
    type: "Writing",
    status: "No change",
    what: "Several spelling errors in the on-screen text: “Demonetised” was misspelt, “Viewtime” was set as one word where it should be “view-time”, “Pooch le” should have been “Pooch lein”, “Dimag” should be “Dimaag”, “ese” should be “aise”, and “zahan” should be “Jahan”.",
    action:
      "The published video has not been changed. On-screen text now gets a spelling and grammar pass before anything goes out.",
  },
  {
    id: "orry-remarks",
    title: "Orry on PM Modi, social issues & online hate",
    url: "https://www.youtube.com/watch?v=82gqnONX5IQ",
    format: "Long form",
    channel: "Learn",
    type: "Editorial",
    status: "Corrected",
    what: "Two remarks in the episode, one on trans lives and gender-neutral washrooms and one about another creator, went against what we stand for, and we let them run.",
    action:
      "An apology was issued in a later video, a corrigendum was added to the description, and both sections were trimmed.",
  },

  // ---------------------------------------------------------------------
  // Short form — KK Create
  // ---------------------------------------------------------------------
  {
    id: "vote-chori",
    title: "Vote Chori",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Removed",
    what: "We showed a person registered to vote in four places and framed it as votes cast in four places. Being registered more than once is not the same as voting more than once, and allegations of this kind are not new.",
    action:
      "The reel was taken down and we issued an apology through a story, clarifying what the record actually showed and addressing the questions raised about funding.",
  },
  {
    id: "origin-of-sattu",
    title: "Origin of Sattu",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Removed",
    what: "The origin story was muddled. Saktu, the forerunner described in Colleen Taylor Sen's Feasts and Fasts: A History of Food in India, was made from barley; modern sattu is made from chickpea. Tsampa, the Tibetan dish, is also barley-based, which is where the confusion came from.",
    action:
      "Removed from all our channels. Origin stories now carry more than one source, cross-checked against each other.",
  },
  {
    id: "history-of-pizza",
    title: "History of Pizza",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Removed",
    what: "The popular story of how Pizza Margherita got its name, which we repeated, is an invented tradition rather than history. Zachary Nowak's 2015 paper traces how the story was made up.",
    sources: [
      {
        label:
          "Nowak, Z. (2015). Folklore, Fakelore, History: Invented Tradition and the Origins of the Pizza Margherita",
        href: "https://www.researchgate.net/publication/263340437_Folklore_Fakelore_History_Invented_Tradition_and_the_Origins_of_the_Pizza_Margherita",
      },
      {
        label: "BBC Food: archived page",
        href: "https://web.archive.org/web/20121231225517/http://www.bbc.co.uk/food/0/20515123",
      },
    ],
    action: "Removed from all platforms.",
  },
  {
    id: "nuts-and-drupes",
    title: "Nuts and Drupes",
    url: "https://www.instagram.com/reel/DJJr7OwyZ1B/",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Under review",
    what: "We put walnuts in a category of their own, apart from drupes. Walnuts are drupaceous nuts, or pseudo-drupes. The same reel had a section explaining what a drupe is, which makes the slip a sharper one.",
    sources: [
      {
        label:
          "The Guardian: When is a nut not a nut?",
        href: "https://www.theguardian.com/science/blog/2016/nov/10/hips-haws-and-drupes-when-is-a-nut-not-a-nut",
      },
    ],
    action: "Under review.",
  },
  {
    id: "kota-fan-grills",
    title: "Kota and career options",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Removed",
    what: "We opened with a viral clip said to show hostel ceiling fans caged to prevent student suicides. The District Magistrate of Kota later clarified that the video was misleading. Several news outlets had carried it, but none had checked it themselves. Each reported only that it was circulating. We took their word for it.",
    action:
      "The video has been archived. Circular reporting, where outlets cite each other rather than a source, is now something we check for before a claim goes in.",
  },
  {
    id: "kani-art-origin",
    title: "Kani Art of Kashmir",
    url: "https://www.instagram.com/reel/DVA2Q_0kSzm/",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Removed",
    what: "We said the craft of weaving Kani shawls came from Persia during the Mughal era. Kani weaving did flourish under the Mughals, particularly under Akbar, but no reliable source establishes that it arrived in India then.",
    action: "Being removed.",
  },
  {
    id: "kani-art-visual",
    title: "Kani Art of Kashmir",
    url: "https://www.instagram.com/reel/DVA2Q_0kSzm/",
    format: "Short form",
    channel: "KK Create",
    type: "Visual",
    status: "Removed",
    what: "Over the line about the Mughal era we showed a picture of Sultan Zayn al-Abidin. He was not a Mughal. He was a Sultan of Kashmir from the Shah Miri dynasty.",
    action: "Being removed.",
  },
  {
    id: "types-of-eid",
    title: "Types of Eid",
    url: "https://www.instagram.com/reel/DH8UplwyeYI/",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Under review",
    what: "There are two main Eids: Eid al-Fitr and Eid al-Adha. Eid-e-Milad-un-Nabi is widely marked but is not universally held to be a festival, and there are lesser-known Eids observed only by Shia Muslims. Our framing turned a live difference of belief into a settled fact.",
    action: "Under review.",
  },
  {
    id: "textbook-errors",
    title: "Education system (textbook errors)",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Removed",
    what: "We used a source from 2006 for Rajasthan and one from 2015 for Gujarat, and stated both in the present tense without checking whether the textbooks had since been revised. On Odisha, we said the new Education Minister should be held accountable for something that had already been acted on.",
    action: "Archived the same day.",
  },
  {
    id: "javed-akhtar-song",
    title: "Javed Akhtar reel",
    url: "https://www.instagram.com/p/DTsaZJ1EkW1/",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Removed",
    what: "We said Javed Akhtar wrote “Kya Karoon Haye” from Kuch Kuch Hota Hai. It was written by Sameer Anjaan. Our source was a remark made on a chat show rather than the song's credits.",
    action:
      "An apology was posted in the comments three days later and the video was removed. Credits now come from the primary record, not from something said about it.",
  },
  {
    id: "rajputi-dress",
    title: "Rajputi traditional dress",
    url: "https://www.instagram.com/reels/DGzmr7YSzmt/",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Corrected",
    what: "We called the outfit “a traditional Marwari outfit”. Commenters pointed out that it is Rajputi. Our collaborator had meant the Marwar region rather than the community, but the distinction matters a great deal to the community it belongs to, and the video had already reached 500,000 views.",
    action:
      "We shot a new piece to camera clarifying that it is a Rajputi poshaak, added it to the start, and reuploaded the corrected version.",
  },
  {
    id: "lavani-pinga",
    title: "Lavani dance",
    url: "https://www.instagram.com/reels/DDJJmCmNKnO/",
    format: "Short form",
    channel: "KK Create",
    type: "Visual",
    status: "Corrected",
    what: "We scored part of a video about Lavani with “Pinga” from Bajirao Mastani. Several viewers pointed out that Pinga and Lavani are different dance forms.",
    action:
      "The original was archived, the song replaced with a Lavani track, and the video reposted.",
  },
  {
    id: "unusual-temples",
    title: "Unusual Temples of India",
    url: "https://www.youtube.com/shorts/oPUHUbnoz44",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Removed",
    what: "We placed the “alien temple” in Telangana. It is in Salem district, Tamil Nadu.",
    action:
      "An apology and a clarification went into the description and caption. The video has since been removed everywhere.",
  },
  {
    id: "types-of-poha",
    title: "Types of Poha",
    url: "https://www.instagram.com/p/DL4W6y3STFT/",
    format: "Short form",
    channel: "KK Create",
    type: "Writing",
    status: "Corrected",
    what: "In the first cut we called the Andhra Pradesh dish “Puliyogre Poha”. It is Atukula Pulihora.",
    action: "Archived, corrected and reuploaded.",
  },
  {
    id: "potol-posto",
    title: "Poshto / Parwal reel",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Removed",
    what: "We said Potol Posto is a dish from North East India. It is associated with West Bengal. Our source for the claim was a YouTube short. Going back over the whole script afterwards turned up more claims resting on sources that were not strong enough.",
    action: "The video was taken down.",
  },
  {
    id: "origin-of-chaat",
    title: "Origin of Chaat",
    url: "https://www.instagram.com/reels/DFHUxGCyk1f/",
    format: "Short form",
    channel: "KK Create",
    type: "Writing",
    status: "Under review",
    what: "Our hook, “Ye chatpati chaat actually bimaari mitaane ke liye bani thi”, presented the Shah Jahan theory as the origin. There are several theories. One of the earliest references is in the Manasollasa, a Sanskrit text composed in verse by King Someshvara III, a 12th-century ruler of southwestern India.",
    sources: [
      {
        label: "Oxford Food Symposium 2021 proceedings, p. 19 (PDF)",
        href: "https://www.oxfordsymposium.org.uk/wp-content/uploads/2021/07/2021-OFS-Proceedings.pdf",
      },
      {
        label: "The Hindu: Chaat, K T Achaya (archived)",
        href: "https://web.archive.org/web/20240423110553/https://www.thehindu.com/life-and-style/food/chaat-kt-achaya/article26203395.ece",
      },
    ],
    action:
      "Under review. We no longer flatten a contested history into a single story to make a stronger hook. Where the record is unsettled, the reel says so.",
  },
  {
    id: "origin-of-petha",
    title: "Origin of Petha",
    url: "https://www.instagram.com/reel/DFMtVMbtMMS/",
    format: "Short form",
    channel: "KK Create",
    type: "Writing",
    status: "Under review",
    what: "Another origin story told more firmly than the record allows. We also described Agra as “wo sheher jo kabhi India ka capital tha”. There was no India as a nation-state then; it was the Mughal Empire's capital. The Nuskha-i Shah Jahani, the cookbook tradition associated with Shah Jahan's kitchen, covers murabbas, pickles, halwas and many sweets, but carries no such origin for petha.",
    sources: [
      {
        label:
          "Condé Nast Traveller: Agra, the Mughals and north India's favourite Diwali sweet",
        href: "https://www.cntraveller.in/story/agra-mughals-north-india-favourite-diwali-sweets-petha/",
      },
    ],
    action: "Under review.",
  },
  {
    id: "shivaji-quote",
    title: "Chhatrapati Shivaji Maharaj",
    url: "https://www.youtube.com/shorts/t7AY9dH9rpo",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Under review",
    what: "We used the line “Kaash meri maa bhi itni hi sundar hoti, toh main bhi aaj sundar dikhta.” We had two sources for it, Jadunath Sarkar's Shivaji and His Times (1919) and N S Takakhav's The Life of Shivaji Maharaj (1921), but both were written centuries after the events. The source generally held to be the most reliable, the Sabhasad Bakhar written at Rajaram's court in 1697, does not contain the line.",
    sources: [
      {
        label: "Rare Book Society of India: Sabhasad Bakhar, 1697 (PDF)",
        href: "https://www.rarebooksocietyofindia.org/book_archive/196174216674_10157030513711675.pdf",
      },
    ],
    action:
      "Archived on Instagram. The decision on the YouTube version is still open.",
  },
  {
    id: "shivaji-visual",
    title: "Chhatrapati Shivaji Maharaj",
    url: "https://www.youtube.com/shorts/t7AY9dH9rpo",
    format: "Short form",
    channel: "KK Create",
    type: "Visual",
    status: "Under review",
    what: "In the first three seconds a woman is shown wearing a burqa, and in the very next shot she appears dressed as a Hindu bride. The cut does not hold together.",
    action:
      "Archived on Instagram. The decision on the YouTube version is still open.",
  },
  {
    id: "ai-modi-meloni",
    title: "English Words that only Indians use",
    format: "Short form",
    channel: "KK Create",
    type: "Editorial",
    status: "Removed",
    what: "We made an AI-generated video of a call between the Indian and Italian Prime Ministers. It was meant to be light-hearted, but it read as a real exchange, it pulled focus from the actual subject of the reel, and nowhere did we say that it was fictional and AI-generated.",
    action: "Archived.",
  },
  {
    id: "navy-thumbnail",
    title: "Indian Navy",
    url: "https://www.instagram.com/reels/Cskr6jXo8MP/",
    format: "Short form",
    channel: "KK Create",
    type: "Copyright",
    status: "Corrected",
    what: "We used someone else's artwork as the Instagram thumbnail.",
    action:
      "Settled with the original creator, who was paid for the work. The video is still up. Artwork is now checked for ownership before it goes on a post.",
  },
  {
    id: "footage-without-consent",
    title: "Footage used without permission",
    format: "Short form",
    channel: "KK Create",
    type: "Copyright",
    status: "Corrected",
    what: "We used clips from another creator's video, without permission, in three reels: on the Rashmika and Vijay wedding, on Pashmina shawls, and on the sitar.",
    action:
      "Resolved with the creator directly. We no longer draw repeatedly on one source's footage, and licensing is checked before a clip is cut in.",
  },
  {
    id: "tinda-chappan-kaddu",
    title: "Vegetables that are Indian",
    url: "https://www.instagram.com/reel/DFWz5qPNivD/",
    format: "Short form",
    channel: "KK Create",
    type: "Visual",
    status: "Under review",
    what: "The vegetable held up on camera is Chappan Kaddu (round zucchini), not the Tinda (apple gourd) that we were talking about.",
    action: "Under review.",
  },
  {
    id: "visual-hooks-count",
    title: "Types of Visual Hooks",
    url: "https://www.instagram.com/reels/DR1x3oAEQNM/",
    format: "Short form",
    channel: "KK Create",
    type: "Writing",
    status: "Corrected",
    what: "We said there are seven types of visual hooks and then showed six. Viewers caught it in the comments.",
    action:
      "Archived, edited to say “six visual hooks”, and reposted.",
  },
  {
    id: "plant-parts-bulb",
    title: "Parts of the plant we eat",
    url: "https://www.instagram.com/reel/DJBcmftybc-/",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Under review",
    what: "A bulb taken as a whole organ is a modified stem, because its central axis is a shortened stem with leaves attached. But the fleshy part of an onion or a garlic that we actually eat is modified leaves (the fleshy leaf bases), not stem tissue.",
    action: "Under review.",
  },
  {
    id: "marriage-rituals-hook",
    title: "Unusual Rituals of Indian Marriages",
    url: "https://www.instagram.com/reel/DOQM6LukjAT/",
    format: "Short form",
    channel: "KK Create",
    type: "Writing",
    status: "No change",
    what: "The reel opens with “Dulha peeta hai maa ka doodh.” The ritual is symbolic. The mother does not actually breastfeed him, and the hook on its own says otherwise.",
    action: "The video is still up and has not been changed.",
  },
  {
    id: "origin-of-toothbrush",
    title: "Origin of Toothbrush",
    url: "https://www.instagram.com/reel/DQJ6_ZwEoMR/",
    format: "Short form",
    channel: "KK Create",
    type: "Writing",
    status: "No change",
    what: "The reel opens with “Ek criminal ki wajah se aaj poori duniya brush karti hai.” William Addis made the first mass-produced toothbrush in the 18th century, but toothbrushes go back to around 3500 BCE with the Egyptians and Babylonians, and the Chinese are credited with the first bristle brush. We say this later in the reel, and the opening line contradicts it.",
    sources: [
      {
        label:
          "Library of Congress: Who invented the toothbrush and when was it invented?",
        href: "https://www.loc.gov/everyday-mysteries/categories/technology/item/who-invented-the-toothbrush-and-when-was-it-invented/",
      },
      {
        label: "The Hindu: Brushing through the ages (archived)",
        href: "https://web.archive.org/web/20250818102126/https://www.thehindu.com/children/brushing-through-the-ages/article24253549.ece",
      },
    ],
    action:
      "The video stays up. We no longer open on one version of a story when the reel itself goes on to give another.",
  },
  {
    id: "maharashtra-regions",
    title: "Regions of Maharashtra",
    url: "https://www.instagram.com/reel/DEuPj0nSoBp/",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Under review",
    what: "We used “Ahmednagar”, which was renamed Ahilyanagar in October 2024. We also presented the state's divisions as geographical ones. Maharashtra has no official geographical divisions. The ones we used are its revenue divisions.",
    sources: [
      {
        label:
          "Maharashtra Directorate of Town Planning: administrative structure",
        href: "https://dtp.maharashtra.gov.in/about-maharashtra/administrative-structure/",
      },
    ],
    action:
      "Under review. Place names are now checked against government sources, which carry the current spelling.",
  },
  {
    id: "mutton-prasad",
    title: "Mutton Prasad",
    format: "Short form",
    channel: "KK Create",
    type: "Research",
    status: "Under review",
    what: "The official Rajrappa temple site says animal sacrifice is not performed inside the temple premises, and those who follow the custom do it outside. And Fish Prasadam is an event organised by the Bathini family of Hyderabad; it does not take place inside a temple.",
    sources: [
      {
        label: "Rajrappa Mandir: on the bali tradition",
        href: "https://rajrappamandir.org/rajrappa-temples-bali-tradition-ancient-practice-and-modern-views/",
      },
    ],
    action:
      "Under review. Where a reel rests on what a website said on a given day, it will now carry the date we checked.",
  },
  {
    id: "pronunciations",
    title: "Pronunciations across several reels",
    url: "https://www.instagram.com/reel/C_w-Ad7ItRO",
    format: "Short form",
    channel: "KK Create",
    type: "Writing",
    status: "No change",
    what: "In “Pazhamkanji” the zh is closer to an l than a z, and the same goes for Kozhikode. We used “Alleppey” where the people who live there say Alappuzha. And we said “Udissi” where it is Odissi.",
    action:
      "The published reels have not been changed. Pronunciations are now checked with people from the region before we record, and we use the name locals use.",
  },
  {
    id: "mehr-ceremony-footage",
    title: "Mehr ceremony",
    format: "Short form",
    channel: "KK Create",
    type: "Editorial",
    status: "Removed",
    what: "We used footage of a nikah without taking permission from the people shown in it, and heard from one of them afterwards.",
    action: "Archived from all platforms.",
  },
];

/** Entries grouped by video, so one video with two errors reads as one block. */
export type CorrectionGroup = {
  key: string;
  title: string;
  url?: string;
  format: Correction["format"];
  channel: Correction["channel"];
  items: Correction[];
};

export function groupCorrections(list: Correction[]): CorrectionGroup[] {
  const groups: CorrectionGroup[] = [];
  const byTitle = new Map<string, CorrectionGroup>();

  for (const item of list) {
    // Same title + same format is the same video. Keyed rather than sorted so
    // the hand-ordered list above keeps its order.
    const key = `${item.format}:${item.title}`;
    const existing = byTitle.get(key);
    if (existing) {
      existing.items.push(item);
      // A group inherits a link from whichever of its entries has one.
      existing.url ??= item.url;
      continue;
    }
    const group: CorrectionGroup = {
      key,
      title: item.title,
      url: item.url,
      format: item.format,
      channel: item.channel,
      items: [item],
    };
    byTitle.set(key, group);
    groups.push(group);
  }

  return groups;
}

export function correctionStats(list: Correction[]) {
  const videos = new Set(list.map((c) => `${c.format}:${c.title}`));
  const actioned = list.filter(
    (c) => c.status === "Corrected" || c.status === "Removed",
  );
  return {
    errors: list.length,
    videos: videos.size,
    actioned: actioned.length,
  };
}
