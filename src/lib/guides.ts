/**
 * Informational content for research-stage queries — the searches people make
 * weeks before they search "dentist near me". Without these the site can only
 * ever compete for bottom-of-funnel terms, which are the most contested.
 *
 * Each guide is written to be genuinely useful on its own, and each is anchored
 * to something specific about this region (local prices, the UK diaspora, paan
 * and chhaliya use) that a generic national dental site cannot credibly write.
 */

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  /**
   * In-body links to other pages on this site. Body text is plain strings, so
   * without this a guide can only link out through the related-treatment and
   * read-next cards at the foot of the page. Hub-to-detail links (the cost
   * guide to the root canal cost guide) belong in the body, next to the
   * figure they expand on.
   */
  | { type: "links"; title: string; items: { href: string; label: string; note?: string }[] };

export type Guide = {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  blocks: GuideBlock[];
  faqs: { q: string; a: string }[];
  relatedServices: string[];
};

const SOURCED =
  "Figures are ranges published by private clinics and dental directories across Pakistan, gathered in 2026. They are indicative, not a quotation from this clinic.";

export const GUIDES: Guide[] = [
  {
    slug: "dental-treatment-cost-in-pakistan-2026",
    title: "What dental treatment costs in Pakistan in 2026",
    h1: "What Dental Treatment Costs in Pakistan (2026 Guide)",
    // Search Console, Nov 2026: 632 impressions, 1.1% CTR — the site's
    // second-largest page by impressions. People searching a price saw a
    // snippet with no price in it. The description now leads with the
    // figures from the table below; keep the two in step if prices change.
    //
    // Search Console, 7 days to 29 Nov 2026: CTR 2.7% at position 5.6, up
    // from 0.96% over the three months before the description change. Leave
    // the title and description alone until a month of data has built up.
    // Braces now reads "from PKR 50,000": the old "50,000–300,000" contradicted
    // the braces guide, where aligners run to 400,000+.
    metaTitle: "Dental Treatment Cost in Pakistan 2026: Full Price List",
    metaDescription:
      "Root canal PKR 7,000–25,000, implant PKR 80,000–200,000, braces from PKR 50,000, scaling from PKR 1,500: 2026 prices for 11 dental treatments in Pakistan.",
    excerpt:
      "Published price ranges for every common dental treatment in Pakistan, what makes each one more or less expensive, and how to avoid the quote that doubles halfway through.",
    datePublished: "2026-08-10",
    dateModified: "2026-12-10",
    readingMinutes: 10,
    blocks: [
      {
        // Answer first: a price searcher should not have to scroll to a table.
        type: "p",
        text: "In 2026 a dental check-up at a private clinic in Pakistan typically costs PKR 500 to 3,000, a filling 2,000 to 8,000, a root canal 7,000 to 25,000 and a single implant 80,000 to 200,000. Braces start from about PKR 50,000 for metal, with clear aligners from 150,000 upwards. The table below covers 11 common treatments and what pushes each price up, with our own prices at The Dental Lounge in Mirpur alongside.",
      },
      {
        type: "p",
        text: "The most common reason people delay dental treatment is uncertainty over what it will cost, and the fear of finding out mid-treatment. This guide sets out the ranges private clinics across Pakistan publish for each common treatment in 2026, so you can walk into a consultation with a realistic expectation.",
      },
      {
        type: "callout",
        title: "How to read these numbers",
        text: SOURCED + " The Dental Lounge column is our own price list, checked in December 2026. Prices vary by city, by the clinician's experience, and above all by how complicated your case is. Ask for a written plan before treatment starts; any clinic worth attending will give you one.",
      },
      { type: "h2", text: "Typical price ranges in Pakistan, 2026" },
      {
        // The third column is the clinic's own price list, sent by Dr. Jalal
        // on 3 Dec 2026. Keep it in step with the price bands in services.ts.
        type: "table",
        head: ["Treatment", "Typical published range (PKR)", "At The Dental Lounge, Mirpur (PKR)", "What moves the price"],
        rows: [
          ["Consultation / check-up", "500 – 3,000", "Ask when you book", "Clinic, city, whether X-rays are included"],
          ["Scaling & polishing", "1,500 – 7,000", "6,000 – 10,000", "How much tartar there is"],
          ["Deep cleaning (gum disease)", "10,000 – 12,000", "6,000 – 10,000", "Done in stages under anaesthetic"],
          ["Dental filling", "2,000 – 8,000", "5,000 – 10,000 (composite)", "Size of the cavity and the material used"],
          ["Root canal", "7,000 – 25,000", "8,000 – 15,000", "Front tooth (1 canal) vs molar (3–4 canals)"],
          ["Crown / cap", "15,000 – 60,000", "5,000 – 45,000", "Metal or porcelain-fused-to-metal vs zirconia or all-ceramic"],
          ["Tooth extraction", "2,000 – 10,000", "3,000 simple, with X-rays; 5,000 wisdom tooth; 10,000 – 20,000 surgical", "Simple vs surgical or impacted wisdom tooth"],
          ["Dental implant (per tooth)", "80,000 – 200,000", "80,000 – 200,000, crown included", "Implant brand, and whether bone grafting is needed"],
          ["Braces (full course)", "50,000 – 400,000+", "90,000 – 200,000; clear aligners 110,000 – 200,000", "Metal from 50,000, ceramic from 90,000, clear aligners from 150,000; case complexity"],
          ["Teeth whitening", "15,000 – 40,000", "18,000 – 35,000", "In-clinic session vs custom home trays"],
          ["Complete dentures", "25,000 – 80,000", "2,000 – 6,000 per tooth", "Materials and number of try-in stages"],
        ],
        caption: "Published ranges: private clinics in Pakistan, 2026. The Dental Lounge: our own prices, December 2026.",
      },
      {
        type: "links",
        title: "Detailed price guides",
        items: [
          {
            href: "/guides/root-canal-cost-in-pakistan",
            label: "Root canal cost in Pakistan",
            note: "Price by tooth, the crown that usually follows, and root canal versus extraction.",
          },
          {
            href: "/guides/braces-vs-clear-aligners-in-pakistan",
            label: "Braces and clear aligner prices",
            note: "Metal, ceramic and aligners compared, including the retainer cost.",
          },
          {
            href: "/guides/replacing-a-missing-tooth-implant-bridge-or-denture",
            label: "Implant, bridge or denture: cost to replace a missing tooth",
            note: "Includes the price of a three-unit bridge.",
          },
        ],
      },
      { type: "h2", text: "The three things that actually change your quote" },
      { type: "h3", text: "1. How many surfaces, canals or units are involved" },
      {
        type: "p",
        text: "A root canal on an upper front tooth has one canal. A lower molar can have four, sometimes with curved roots that take twice as long to negotiate. Both are called \"a root canal\", and the price difference between them can be threefold. The same applies to fillings: a small pit on one surface is not the same job as rebuilding three surfaces of a broken molar.",
      },
      { type: "h3", text: "2. What is not included in the headline number" },
      {
        type: "p",
        text: "This is where most unpleasant surprises come from. A root canal on a back tooth almost always needs a crown afterwards, and a crown is a separate cost, often more than the root canal itself. An implant quote may or may not include the crown on top, and may or may not include bone grafting. Ask specifically: what is the total to finish this tooth, from today to completion?",
      },
      { type: "h3", text: "3. Materials" },
      {
        type: "p",
        text: "Implant systems vary widely in price, and so do crown materials. A cheaper implant is not automatically a bad one, but you are entitled to know which system is being used, because if it fails or needs a component in ten years, obscure systems become a problem. Ask for the brand name.",
      },
      { type: "h2", text: "Questions to ask before you agree to anything" },
      {
        type: "ol",
        items: [
          "What is the total cost to finish this tooth, including anything that will be needed afterwards?",
          "What happens if I do nothing? How fast will it get worse, and what will it cost then?",
          "Is there a cheaper option that is still clinically sound, and what am I giving up by choosing it?",
          "Can this be paid in instalments across the treatment?",
          "What is included if something goes wrong in the first year?",
        ],
      },
      { type: "h2", text: "Why the cheapest quote is sometimes the most expensive" },
      {
        type: "p",
        text: "An extraction is always cheaper than a root canal on the day. But once a back tooth is gone, the teeth either side drift, the opposing tooth over-erupts, and replacing it later costs several times what saving it would have. The relevant comparison is root canal versus extraction plus implant, three years from now.",
      },
      {
        type: "p",
        text: "The same logic applies to postponing a small filling. Left alone, a cavity that costs a few thousand rupees to fill becomes a root canal and a crown. Nothing about dental decay improves on its own.",
      },
      { type: "h2", text: "What this means if you are in Mirpur" },
      {
        type: "p",
        text: "At The Dental Lounge, a root canal is PKR 8,000 to 15,000 per tooth, scaling and polishing 6,000 to 10,000, and a composite filling 5,000 to 10,000. A simple extraction is 3,000 with X-rays included. Braces run from 90,000 to 200,000, and implants from 80,000 to 200,000 per tooth with the crown included. Whatever the treatment, you get the price for your own case in writing before anything starts.",
      },
      {
        type: "p",
        text: "Patients from Mirpur District used to travel to Islamabad or Lahore for implants and orthodontics, which added travel and accommodation on top of the treatment fee. That trip is rarely needed now, and its cost belongs in any comparison you make.",
      },
    ],
    faqs: [
      {
        q: "Why do dental prices vary so much between clinics in Pakistan?",
        a: "Three main reasons: the clinician's training and experience, the materials and equipment used, and the complexity of your specific case. A wide range in published prices usually reflects differences in the work rather than arbitrary pricing.",
      },
      // The next four answer price queries that reached this site once each
      // at deep positions (Search Console, Aug–Nov 2026): "teeth scaling
      // charges", "cost of bridge teeth" (position 94), "dentist fees in
      // pakistan", "how much is teeth whitening". Figures come from the table
      // above and the missing-tooth guide; keep them in step.
      {
        q: "What are teeth scaling charges in Pakistan?",
        a: "Routine scaling and polishing is generally published between PKR 1,500 and 7,000, depending mainly on how much tartar has built up. Deep cleaning for established gum disease is a different treatment, done in stages under anaesthetic, and runs from about PKR 10,000 to 12,000. At The Dental Lounge in Mirpur, both are PKR 6,000 to 10,000.",
      },
      {
        q: "How much does a dental bridge cost in Pakistan?",
        a: "A three-unit bridge, replacing one missing tooth using the teeth either side, is generally published between PKR 45,000 and 180,000. The material accounts for most of the spread. A single crown runs PKR 15,000 to 60,000.",
      },
      {
        q: "What is a dentist's consultation fee in Pakistan?",
        a: "Private consultation fees are generally published between PKR 500 and 3,000. Ask whether X-rays are included, because that is the most common reason two quoted fees are not comparable.",
      },
      {
        q: "How much does teeth whitening cost in Pakistan?",
        a: "Professional whitening in a clinic is generally published between PKR 15,000 and 40,000, and at The Dental Lounge in Mirpur it is PKR 18,000 to 35,000. Custom trays for whitening at home usually cost less. Whitening does not change the colour of crowns, veneers or fillings.",
      },
      {
        q: "Can I pay for dental treatment in instalments?",
        a: "Many clinics allow longer treatments such as orthodontics and implants to be paid across the course of treatment. Ask before you start. It is a normal request, not an awkward one.",
      },
      {
        q: "Is dental treatment in Pakistan cheaper than in the UK?",
        a: "Substantially, which is why many British-Kashmiri families arrange treatment during visits home. The important caveat is planning: multi-stage work such as implants and crowns needs enough time in the country to complete, or arranged follow-up with a dentist at home.",
      },
      {
        q: "Should I choose a clinic on price alone?",
        a: "No. Redoing failed dental work costs more than doing it properly the first time, and some of it cannot be undone at all: enamel removed for veneers does not grow back. Judge on the treatment plan, the explanation you are given, and whether the clinic is straight with you about the options.",
      },
    ],
    relatedServices: ["root-canal-treatment-mirpur", "dental-implants-mirpur", "braces-and-orthodontics-mirpur"],
  },

  {
    slug: "dental-treatment-in-mirpur-visiting-from-uk",
    title: "Planning dental treatment during a visit to Mirpur from the UK",
    h1: "Dental Treatment in Mirpur While Visiting from the UK",
    // UK searchers are about a tenth of impressions but a third of clicks
    // (Search Console, Aug–Nov 2026: 580 impressions, 8.3% CTR). The title
    // names the planning question a visitor actually has: what fits the trip.
    metaTitle: "Dental Work in Mirpur on a UK Visit: What Fits in 2 Weeks",
    metaDescription:
      "Visiting Mirpur from the UK? Fillings, scaling and most root canals fit in two weeks; crowns need three to four. What to arrange before you fly.",
    excerpt:
      "Most British Pakistanis trace their roots to Mirpur, Kotli and Bhimber. If you are back for a few weeks, here is what dental work can realistically be completed, and what to avoid starting.",
    datePublished: "2026-08-10",
    dateModified: "2026-12-10",
    readingMinutes: 8,
    blocks: [
      {
        // Answer first; the history paragraph follows.
        type: "p",
        text: "Fillings, extractions, scaling and most root canals can be finished during a two-week visit to Mirpur. Crowns, a root canal followed by a crown, and dentures need three to four weeks. Implants and braces cannot be finished in one trip, though an implant can be placed on one visit and completed on the next. Whatever you need, tell the clinic your return date at the first appointment.",
      },
      {
        type: "p",
        text: "Mirpur is sometimes called Little England for good reason. Most British Pakistanis, often estimated at around 70%, trace their ancestry to Azad Kashmir, overwhelmingly to Mirpur, Kotli and Bhimber districts. The pattern was set in the 1960s, when the construction of Mangla Dam displaced tens of thousands of families and migration to Britain followed. Every summer, thousands of families come back.",
      },
      {
        type: "p",
        text: "A great many of them use the trip to get dental work done. That is a sensible plan, and it goes wrong in one predictable way: treatment started too late in the visit to finish. This guide is about the timing.",
      },
      {
        type: "callout",
        title: "The single most useful thing you can do",
        text: "Tell the clinic your return flight date at the very first appointment, not the third. Almost everything can be sequenced to fit a fixed window, but only if the clinician knows the deadline before planning treatment rather than halfway through it.",
      },
      { type: "h2", text: "What fits comfortably in a two-week visit" },
      {
        type: "ul",
        items: [
          "Examination, X-rays and a full treatment plan",
          "Scaling and polishing, including deep cleaning in stages",
          "Fillings (several can be done across two or three appointments)",
          "Extractions, including most wisdom teeth",
          "Root canal treatment, usually one or two visits",
          "Teeth whitening, in clinic or with home trays you take back with you",
          "Composite bonding for chipped or uneven front teeth",
        ],
      },
      { type: "h2", text: "What needs three to four weeks" },
      {
        type: "ul",
        items: [
          "Crowns and bridges: two appointments about seven to ten days apart, so allow a fortnight minimum after the preparation visit",
          "A root canal followed by a crown on the same tooth: plan for three weeks",
          "Complete or partial dentures, which need four to five appointments across three to six weeks",
          "Porcelain veneers, which involve laboratory work between visits",
        ],
      },
      { type: "h2", text: "What cannot be finished in one trip" },
      {
        type: "p",
        text: "Dental implants and orthodontics both take months by their nature, and no amount of scheduling changes that. An implant needs three to six months for the bone to fuse to the post before the crown goes on. Braces run twelve to twenty-four months with adjustments every four to six weeks.",
      },
      {
        type: "p",
        text: "That does not mean you cannot start. Implants are commonly placed during one visit and restored on the next trip, or the crown is arranged with a dentist in the UK. Orthodontics is harder to split, and starting a course you cannot attend adjustments for is a bad idea, because an untended fixed appliance causes damage.",
      },
      { type: "h2", text: "Before you fly" },
      {
        type: "ol",
        items: [
          "Message the clinic with your dates before you travel, so the first appointment is booked for the day after you land rather than the week you leave.",
          "Ask your UK dentist for any recent X-rays and take copies with you, which saves repeating them.",
          "Bring a list of your medications and any medical conditions, particularly diabetes, blood thinners and bisphosphonates, all of which change dental planning.",
          "Get a written treatment plan with costs at the first appointment, before work begins.",
          "Ask what happens if something needs attention after you return to Britain, and get the treatment details in writing so a UK dentist can pick it up.",
        ],
      },
      { type: "h2", text: "Bringing children and older relatives" },
      {
        type: "p",
        text: "Two groups tend to get overlooked on these trips. The first is children, who often have not been seen by a dentist for the whole period between visits. A check-up, fluoride varnish and fissure sealants take one short appointment and prevent most of what would otherwise develop before the next trip.",
      },
      {
        type: "p",
        text: "The second is elderly parents living in Pakistan year-round, for whom the visit is the practical moment to sort out dentures that no longer fit, or teeth that have been painful for months without anyone arranging anything. Dentures in particular need four to five appointments, so raise it in the first week of your stay rather than the last.",
      },
      { type: "h2", text: "Getting to the clinic" },
      {
        type: "p",
        text: "The Dental Lounge is at Sardar Plaza, Fazal Chowk, in the centre of New Mirpur City, a few minutes from Kachehri Chowk and Allama Iqbal Road, and easy to reach from the sectors. If family are in Dadyal it is roughly 45 minutes, from Chakswari around 35, from Khari Sharif about 15, and from Bhimber about an hour. We are open until 9pm every day (from 4pm on Fridays), which usually means an appointment can be fitted around whatever else the visit involves.",
      },
      { type: "h2", text: "A note on doing it well rather than quickly" },
      {
        type: "p",
        text: "Compressing treatment is not the same as rushing it. Some stages have biological waiting times that cannot be shortened: bone healing, gum settling, cement setting. A clinic willing to skip those to fit your flight is not doing you a favour. If something does not fit, the better answer is to do the urgent part now and plan the rest properly for the next visit.",
      },
      {
        type: "p",
        text: "It also helps to be realistic about what you are comparing. Treatment in Pakistan is substantially cheaper than the equivalent private work in Britain, but the comparison only holds if the work is finished and lasts. A crown fitted in a hurry that fails in eighteen months, needing replacement in the UK at UK prices, was not the saving it looked like. Plan the visit properly and the economics are good; rush it and they are not.",
      },
    ],
    faqs: [
      {
        q: "Can I get a dental implant during a two-week visit to Mirpur?",
        a: "The implant can be placed, but not finished. The post needs three to six months to integrate with the bone before the crown is fitted, so the crown is normally done on a later trip or arranged with your dentist in the UK.",
      },
      {
        q: "Will a UK dentist take over treatment started in Pakistan?",
        a: "Usually yes, provided you have the details in writing: what was done, which materials and which implant system if relevant. Ask for that documentation before you fly home.",
      },
      {
        q: "How far in advance should I book?",
        a: "The summer months are the busiest for visiting patients. Message before you travel rather than after you arrive, so the first appointment is early in your stay and there is room to sequence the rest.",
      },
      {
        q: "Can I be seen in Mirpur if my family is in Dadyal, Bhimber or Kotli?",
        a: "Yes. Mirpur is the district hub, and patients travel in from all three routinely. Journey times are roughly 45 minutes from Dadyal, an hour from Bhimber and an hour and a half from Kotli.",
      },
    ],
    relatedServices: ["dental-implants-mirpur", "dental-crowns-and-bridges-mirpur", "root-canal-treatment-mirpur", "childrens-dentistry-mirpur"],
  },

  {
    slug: "toothache-emergency-what-to-do",
    title: "Toothache and dental emergencies: what to do now",
    h1: "Toothache & Dental Emergencies: What To Do Right Now",
    metaTitle: "Toothache Emergency: What To Do | Dentist Mirpur AJK",
    metaDescription:
      "What to do for severe toothache, facial swelling or a knocked-out tooth: what helps, what makes it worse, and where to get emergency dental care in Mirpur.",
    excerpt:
      "Practical first steps for the most common dental emergencies, the home remedies that actively cause harm, and the warning signs that mean you should go to hospital rather than wait.",
    datePublished: "2026-08-10",
    dateModified: "2026-08-10",
    readingMinutes: 7,
    blocks: [
      {
        type: "callout",
        title: "Go to hospital immediately, not to a dental clinic, if you have",
        text: "Swelling that is closing your eye or spreading down your neck; difficulty swallowing, opening your mouth or breathing; a high fever with facial swelling; or bleeding you cannot stop after 20 minutes of firm pressure. A spreading dental infection is a medical emergency and can become life-threatening.",
      },
      { type: "h2", text: "Severe toothache" },
      {
        type: "ul",
        items: [
          "Take the painkiller you would normally take, at the normal dose, on time rather than waiting for the pain to peak",
          "Keep your head elevated, including when sleeping, because lying flat increases pressure and pain",
          "Rinse gently with warm salt water",
          "Avoid very hot, very cold and very sweet food and drink",
          "Do not put aspirin directly on the gum: it burns the tissue and does nothing for the tooth",
          "Do not apply heat to the outside of the face if there is any swelling",
        ],
      },
      {
        type: "p",
        text: "Painkillers manage the symptom. They do not treat the cause, and a nerve infection does not resolve on its own. If the pain is severe enough that you are searching for advice at night, book an appointment for the next day.",
      },
      { type: "h2", text: "Facial swelling" },
      {
        type: "p",
        text: "Swelling means the infection has spread beyond the tooth. This needs to be seen the same day. Note the warning signs in the box above, and if any apply, go to hospital instead. Antibiotics bought without a prescription are a common shortcut here and a poor one: they may briefly reduce the swelling while the underlying tooth continues to deteriorate, and repeated courses drive resistance.",
      },
      { type: "h2", text: "A knocked-out adult tooth" },
      {
        type: "ol",
        items: [
          "Find the tooth and pick it up by the crown (the white part). Never touch the root.",
          "If it is dirty, rinse it briefly in milk or the patient's own saliva. Do not scrub it and do not use tap water for more than a second.",
          "If you can, put it straight back into the socket and bite gently on a clean cloth to hold it.",
          "If you cannot, keep it in a cup of milk. Milk is far better than water.",
          "Get to a dentist within the hour. Time is the single biggest factor in whether the tooth survives.",
        ],
      },
      {
        type: "p",
        text: "A knocked-out baby tooth is different. Do not put it back, as that can damage the developing adult tooth underneath. Have the child seen, but the tooth itself is not replanted.",
      },
      { type: "h2", text: "Broken tooth or lost filling" },
      {
        type: "ul",
        items: [
          "Keep the area clean and chew on the other side",
          "Cover a sharp edge with sugar-free chewing gum or dental wax if it is cutting your tongue",
          "Do not use household glue on a broken tooth or crown under any circumstances",
          "Save the fragment or the crown and bring it with you",
          "Book within a few days, because an exposed tooth deteriorates quickly",
        ],
      },
      { type: "h2", text: "Bleeding after an extraction" },
      {
        type: "ol",
        items: [
          "Roll clean gauze or a clean cloth into a firm pad, place it directly over the socket, and bite down hard for 20 minutes without checking it.",
          "Sit upright. Do not lie down.",
          "Do not rinse, spit or use a straw, as these dislodge the clot.",
          "If it is still bleeding heavily after two full 20-minute attempts, contact the clinic or go to hospital.",
        ],
      },
      { type: "h2", text: "Home remedies that make things worse" },
      {
        type: "ul",
        items: [
          "Aspirin held against the gum, which causes a chemical burn",
          "Clove oil applied neat and repeatedly, which irritates the tissue (a small amount on cotton is the limit)",
          "Heat packs on a swollen face, which encourage the infection to spread",
          "Leftover antibiotics from a previous illness, or a course bought over the counter without examination",
          "Trying to lance a gum abscess yourself",
        ],
      },
      { type: "h2", text: "Emergency dental care in Mirpur" },
      {
        type: "p",
        text: "The Dental Lounge is at Fazal Chowk in New Mirpur City and is open until 9pm seven days a week (from 4pm on Fridays), with slots kept free each day for acute pain and swelling. Call ahead so we know you are coming, particularly if you are travelling in from Dadyal, Bhimber or Kotli.",
      },
    ],
    faqs: [
      {
        q: "Is toothache an emergency?",
        a: "Severe toothache needs prompt treatment but is not usually a medical emergency. Facial swelling, difficulty swallowing or breathing, or a fever alongside dental pain is an emergency: go to hospital immediately rather than waiting for a dental appointment.",
      },
      {
        q: "Will antibiotics cure my toothache?",
        a: "No. Antibiotics can control a spreading infection temporarily, but the source is inside the tooth and they cannot reach it. The tooth still needs a root canal or extraction, and taking antibiotics without treating the cause simply delays it.",
      },
      {
        q: "How long can I leave a knocked-out tooth before it cannot be saved?",
        a: "The chance of survival falls sharply after about an hour outside the mouth. Store it in milk, not water, and get to a dentist as fast as you can. Replanting it yourself immediately is better still.",
      },
      {
        q: "Can I be seen the same day in Mirpur?",
        a: "Yes. We keep daily slots for acute pain, swelling and broken teeth, and we are open until 9pm every day, from 4pm on Fridays. Call +92 345 308 1698 first so we can hold a time.",
      },
    ],
    relatedServices: ["tooth-extraction-mirpur", "root-canal-treatment-mirpur", "dental-fillings-mirpur", "childrens-dentistry-mirpur"],
  },

  {
    slug: "paan-chhaliya-gutka-and-your-mouth",
    title: "Paan, chhaliya and gutka: what they do to your mouth",
    h1: "Paan, Chhaliya and Gutka: What They Do To Your Mouth",
    metaTitle: "Paan, Chhaliya & Gutka: Oral Health Risks | Guide",
    metaDescription:
      "What areca nut, paan and gutka do to teeth, gums and the mouth lining: early signs of submucous fibrosis and oral cancer, and where to get screened in Mirpur AJK.",
    excerpt:
      "Pakistan has among the highest oral cancer rates in the world, and areca nut is the main reason. What to look for, and why a two-minute check at every dental visit matters more than anything else we do.",
    datePublished: "2026-08-10",
    dateModified: "2026-08-10",
    readingMinutes: 7,
    blocks: [
      {
        type: "p",
        text: "Paan, chhaliya, gutka, mainpuri and naswar are part of daily life across Pakistan and Azad Kashmir. They are also the single biggest preventable cause of serious mouth disease in this population, and the harm is not limited to stained teeth.",
      },
      {
        type: "p",
        text: "This is written to be useful rather than to lecture. If you use these products, knowing what to watch for is worth far more than being told to stop.",
      },
      { type: "h2", text: "What the staining actually is" },
      {
        type: "p",
        text: "The deep red-brown stain from paan and the dark stain from tobacco bind into the enamel surface and into any roughness on it. Scaling and polishing removes most of it. It comes back, and it comes back faster each time, because the enamel surface becomes progressively rougher.",
      },
      { type: "h2", text: "Gum disease and tooth loss" },
      {
        type: "ul",
        items: [
          "Areca nut and tobacco reduce blood flow to the gums, which masks bleeding, so gum disease progresses further before you notice it",
          "The lime paste used in paan is strongly alkaline and abrasive, wearing down the tooth surface and irritating the gum",
          "Holding a quid in the same part of the mouth concentrates all of this in one place, which is why the damage is often worst on one side",
          "Healing after extractions and surgery is slower and more likely to go wrong",
        ],
      },
      { type: "h2", text: "Oral submucous fibrosis" },
      {
        type: "p",
        text: "This is the one most people have not heard of, and it is the one that changes lives. Areca nut causes the soft lining of the mouth to become progressively stiff and fibrous. The tissue loses its elasticity, and the mouth slowly stops opening properly.",
      },
      {
        type: "p",
        text: "It is not reversible. Advanced cases cannot open wide enough to eat normally or to be treated dentally, and it carries a significantly raised risk of turning cancerous. The early signs are:",
      },
      {
        type: "ul",
        items: [
          "A burning sensation when eating spicy food that is new or getting worse",
          "The mouth feeling tight, or noticing you cannot open as wide as you used to",
          "Pale, blanched or marble-like patches inside the cheeks",
          "Firm vertical bands you can feel with your finger inside the cheek",
          "Loss of the normal flexibility of the lips or tongue",
        ],
      },
      { type: "h2", text: "Oral cancer: what to check for" },
      {
        type: "p",
        text: "Pakistan has among the highest rates of oral cancer in the world, and it is strongly associated with areca nut and tobacco use. It is also one of the few cancers you can look for yourself, in a mirror, in two minutes.",
      },
      {
        type: "callout",
        title: "Get any of these checked without waiting",
        text: "An ulcer or sore that has not healed in three weeks. A white or red patch anywhere in the mouth. A lump or thickening in the cheek, tongue or neck. Numbness of the lip or tongue. Persistent difficulty swallowing. A loose tooth with no obvious dental cause. Bleeding with no obvious cause.",
      },
      {
        type: "p",
        text: "Caught early, oral cancer is often very treatable. Caught late, it is not. The difference is usually how long someone waited before having a painless ulcer looked at.",
      },
      { type: "h2", text: "Cutting down realistically" },
      {
        type: "ol",
        items: [
          "Count what you actually use in a day for one week. Most people underestimate substantially.",
          "Change the trigger rather than fighting the craving: identify the specific times of day, and put something else in that slot.",
          "Switch the hand or the side of the mouth you hold it in, which breaks the automaticity and reduces concentration of damage in one spot.",
          "Do not swap gutka for plain chhaliya assuming it is safe: areca nut alone causes submucous fibrosis without any tobacco at all.",
          "Tell whoever you share these with that you are cutting down; social supply is the hardest part to break.",
        ],
      },
      { type: "h2", text: "What about naswar and shisha?" },
      {
        type: "p",
        text: "Naswar is smokeless tobacco held in the lip or cheek, and it carries the same category of risk as gutka: gum recession at the exact spot it is held, white patches, and raised oral cancer risk. Because it sits in one place for long periods, the damage is often dramatic and very localised: a strip of receded gum and exposed root on one side only.",
      },
      {
        type: "p",
        text: "Shisha is frequently assumed to be milder than cigarettes because the smoke passes through water. It is not. A single session typically involves inhaling over a much longer period than one cigarette, and it carries the same staining, gum disease and oral cancer risks as smoking, plus the infection risk of shared mouthpieces.",
      },
      { type: "h2", text: "If you have already stopped" },
      {
        type: "p",
        text: "The risk falls after stopping, though not immediately and not all the way back to baseline. That makes continued checks worthwhile, because the tissue changes that occurred while you were using these products should still be monitored for some years afterwards. Scaling and whitening can also deal with the staining that is left behind, which for many people is the visible reminder they most want gone.",
      },
      { type: "h2", text: "What we do at every appointment" },
      {
        type: "p",
        text: "Every examination at The Dental Lounge in Mirpur includes a soft-tissue check of the cheeks, tongue, floor of the mouth and palate, and a check of how far your mouth opens. It takes two minutes, it is not optional, and for this population it is the most valuable part of the visit.",
      },
      {
        type: "p",
        text: "If you use paan, chhaliya, gutka or naswar, tell us plainly, without embarrassment. Nobody here is going to lecture you about it. What it changes is how closely we look and how often we ask you back, and that is the whole point.",
      },
    ],
    faqs: [
      {
        q: "Is chhaliya without tobacco safe?",
        a: "No. Areca nut on its own causes oral submucous fibrosis and is classified as a carcinogen independently of tobacco. Plain chhaliya and sweet supari carry real risk.",
      },
      {
        q: "Can submucous fibrosis be cured?",
        a: "Established fibrosis cannot be reversed. Treatment can improve symptoms and mouth opening, and stopping areca nut halts progression, which is why recognising the early signs matters so much.",
      },
      {
        q: "How often should I be checked if I use paan or gutka?",
        a: "Every three to four months rather than every six. The check is quick and it is the thing most likely to catch a problem while it is still easy to treat.",
      },
      {
        q: "Can the staining be removed completely?",
        a: "Scaling and polishing removes most surface staining and teeth return close to their natural shade. Deep staining that has penetrated the enamel may need whitening, and it will return with continued use.",
      },
    ],
    relatedServices: ["teeth-cleaning-and-scaling-mirpur", "general-dentistry-mirpur", "teeth-whitening-mirpur"],
  },
  {
    slug: "dental-treatment-during-ramadan",
    title: "Dental treatment and toothache during Ramadan",
    h1: "Dental Treatment and Toothache During Ramadan",
    metaTitle: "Dental Treatment During Ramadan | Fasting & Your Teeth",
    metaDescription:
      "Does a filling break your fast? What to do about toothache while fasting, how to protect your teeth between iftar and suhoor, and when to book in Mirpur.",
    excerpt:
      "Most dental treatment can be done while fasting, and toothache is not something to endure for thirty days. What the common scholarly positions say, what we do differently during Ramadan, and how to time an appointment.",
    datePublished: "2026-09-21",
    dateModified: "2026-09-21",
    readingMinutes: 7,
    blocks: [
      {
        type: "p",
        text: "Every Ramadan we see the same two patterns. People put off treatment they already needed until after Eid, and people endure toothache for weeks because they assume nothing can be done while they are fasting. Neither is necessary, and the second one is how a filling turns into a root canal.",
      },
      {
        type: "callout",
        title: "We are dentists, not scholars",
        text: "What follows describes the positions commonly held by scholars and widely relied on by Muslim patients and clinicians. It is not a fatwa. If a specific procedure worries you, ask an aalim you trust, and tell us what you have been advised, because we can almost always work around it.",
      },
      { type: "h2", text: "Does dental treatment break the fast?" },
      {
        type: "p",
        text: "The general position most scholars take is that dental treatment does not invalidate the fast so long as nothing is deliberately swallowed. The fast is broken by what reaches the stomach intentionally, not by instruments, a dentist working in your mouth or the taste of a material.",
      },
      {
        type: "ul",
        items: [
          "Examinations and X-rays: no scholarly concern at all",
          "Fillings, crown preparation and extractions: widely held not to break the fast, provided water and debris are suctioned out rather than swallowed",
          "Local anaesthetic injections: the majority position is that an injection carrying no nutrition does not break the fast",
          "Scaling and polishing: the same principle applies, but it uses the most water of any routine procedure, so it is the one most people prefer to move to the evening",
        ],
      },
      {
        type: "p",
        text: "The practical risk in all of these is accidental swallowing, not the treatment itself. High-volume suction handles that, and if you tell us you are fasting we use it more aggressively and sit you more upright than we otherwise would.",
      },
      { type: "h2", text: "Toothache while fasting" },
      {
        type: "p",
        text: "Severe toothache is a medical problem, and the general principle in Islamic jurisprudence is that medical necessity permits breaking a fast, to be made up later. Most people with toothache never reach that point, but nobody should spend a month in pain on the assumption that treatment has to wait.",
      },
      {
        type: "p",
        text: "Practically: painkillers can be taken at suhoor and after iftar, which covers a good part of the day. If the pain is waking you at night, if there is swelling, or if the tooth hurts to touch, that is an infection and it will not resolve on its own. See someone. Facial swelling that is spreading towards the eye or the floor of the mouth is a hospital matter the same day, fasting or not.",
      },
      { type: "h2", text: "What Ramadan does to your mouth" },
      {
        type: "p",
        text: "Two things change during fasting, and both matter more than people expect.",
      },
      { type: "h3", text: "Dry mouth" },
      {
        type: "p",
        text: "Saliva is the mouth's own defence: it washes away food, neutralises acid and carries minerals back into enamel. Going without water through a long summer day reduces saliva flow considerably, and a dry mouth is a mouth with its guard down. It is also the main reason for the bad breath people notice in themselves during Ramadan, far more than anything they ate at suhoor.",
      },
      {
        type: "ul",
        items: [
          "Drink water steadily between iftar and suhoor rather than in two large amounts",
          "Go easy on tea and coffee after iftar, as both increase fluid loss",
          "Breathe through your nose rather than your mouth where you can, particularly while sleeping",
        ],
      },
      { type: "h3", text: "The sugar at both ends of the day" },
      {
        type: "p",
        text: "Iftar is, by long tradition, sweet: dates, mithai, jalebi, Rooh Afza, and more tea than usual. None of that is a problem in itself. The problem is that it arrives on a dry mouth with little saliva to buffer it, and then often continues in small amounts across the whole evening. Enamel is attacked for as long as sugar keeps being reintroduced, so grazing on sweets from iftar until bed is considerably worse than eating the same quantity in one sitting.",
      },
      { type: "h2", text: "Brushing and miswak" },
      {
        type: "p",
        text: "Brush after suhoor and again before bed, but not straight after iftar if you have had something acidic; in that case wait about half an hour so you are not brushing softened enamel. Use a fluoride toothpaste and spit rather than rinse, so some fluoride stays on the teeth.",
      },
      {
        type: "p",
        text: "Miswak during fasting hours is accepted by the great majority of scholars, and it is effective at disrupting plaque. It is not a substitute for a fluoride toothpaste, though: miswak cleans, but it does not remineralise enamel the way fluoride does. Use both, at different times of day.",
      },
      { type: "h2", text: "Booking around fasting hours" },
      {
        type: "p",
        text: "We are open until 9pm every day, from 4pm on Fridays, which in practice means most Ramadan appointments fall into one of two slots: late morning, when you have energy but have not been fasting long, or after iftar, when nobody minds the water spray. Long treatments and anything involving scaling are easier after iftar. Short appointments, check-ups and reviews are easier in the morning.",
      },
      {
        type: "p",
        text: "One planning note: Ramadan falls roughly eleven days earlier each year, so it moves steadily backwards through the seasons. Treatment that needs several visits over a few months, such as a root canal and crown, a denture or the early stages of an implant, is much easier to sequence if you start before Ramadan rather than trying to fit it inside.",
      },
    ],
    faqs: [
      {
        q: "Does a dental injection break the fast?",
        a: "The majority scholarly position is that an injection which carries no nutritional value does not break the fast, and dental local anaesthetic falls into that category. If you have been advised otherwise, tell us and we will arrange the appointment after iftar instead.",
      },
      {
        q: "Can I have a tooth taken out while fasting?",
        a: "Yes. An extraction does not break the fast provided you do not swallow blood or water deliberately, and we use suction throughout. Afterwards you will be asked to bite on gauze rather than rinse, which suits fasting well.",
      },
      {
        q: "Can I have scaling done during Ramadan?",
        a: "Yes, though it uses more water than any other routine procedure, so most fasting patients prefer an evening appointment. It is the one treatment we actively suggest moving after iftar.",
      },
      {
        q: "Why is my breath worse during Ramadan?",
        a: "Reduced saliva, not food. A dry mouth allows the bacteria responsible for odour to multiply. Drinking enough water between iftar and suhoor, brushing at both ends of the day and cleaning your tongue makes a noticeable difference.",
      },
      {
        q: "Should I just wait until after Eid for treatment?",
        a: "Only if nothing hurts and nothing is actively decaying. Waiting a month with a symptomatic tooth is how a filling becomes a root canal, and a root canal becomes an extraction. A check-up costs you nothing to attend and tells you whether waiting is safe.",
      },
    ],
    relatedServices: ["general-dentistry-mirpur", "teeth-cleaning-and-scaling-mirpur", "root-canal-treatment-mirpur"],
  },

  {
    slug: "replacing-a-missing-tooth-implant-bridge-or-denture",
    title: "Replacing a missing tooth: implant, bridge or denture",
    h1: "Replacing a Missing Tooth: Implant, Bridge or Denture?",
    metaTitle: "Implant vs Bridge vs Denture | Missing Tooth Mirpur AJK",
    metaDescription:
      "The three ways to replace a missing tooth compared: cost, how long each lasts, how many visits, and what happens to the teeth either side if you leave the gap.",
    excerpt:
      "A gap at the back is easy to live with and expensive to ignore. What an implant, a bridge and a denture each actually involve, what they cost in Pakistan, and how to choose between them.",
    datePublished: "2026-09-21",
    dateModified: "2026-09-21",
    readingMinutes: 9,
    blocks: [
      {
        type: "p",
        text: "Losing a front tooth sends people to a dentist within the week. Losing a back one often sends nobody anywhere, because it does not show and chewing adapts. That is the gap that causes the most expensive problems five years later, and the reason is mechanical rather than cosmetic.",
      },
      { type: "h2", text: "What happens if you leave the gap" },
      {
        type: "p",
        text: "Teeth are held in position by their neighbours. Remove one and three things begin, slowly and without symptoms:",
      },
      {
        type: "ol",
        items: [
          "The teeth either side tilt into the space, which opens food traps and makes them harder to clean and more likely to decay",
          "The tooth in the opposing jaw, with nothing to bite against, drifts down or up out of its socket (over-eruption), and it can eventually make the tooth unrestorable",
          "The bone that held the root, no longer loaded by chewing, resorbs and shrinks, which is what later makes an implant harder and sometimes means bone grafting",
        ],
      },
      {
        type: "p",
        text: "None of this hurts, which is precisely why it gets missed. The practical consequence is that the cheapest moment to replace a tooth is early, and the options narrow the longer you wait.",
      },
      { type: "h2", text: "The three options side by side" },
      {
        type: "table",
        head: ["", "Implant", "Bridge", "Denture (partial)"],
        rows: [
          ["What it is", "A titanium post in the jawbone with a crown on top", "A crown on the teeth either side carrying a false tooth between them", "A removable plate carrying one or more false teeth"],
          ["Neighbouring teeth", "Untouched", "Must be filed down, permanently", "Untouched, though clasps rest on them"],
          ["Typical cost (PKR)", "80,000 – 200,000 per tooth", "45,000 – 180,000 for a three-unit bridge", "25,000 – 80,000"],
          ["Time to complete", "3 – 6 months", "2 – 3 weeks", "3 – 6 weeks"],
          ["Typical lifespan", "15+ years, often much longer", "10 – 15 years", "5 – 8 years, with adjustments"],
          ["Preserves jawbone", "Yes", "No", "No"],
          ["Removable", "No", "No", "Yes"],
        ],
        caption: "Indicative ranges for private clinics in Pakistan, 2026. Cost depends heavily on materials and on whether grafting is needed.",
      },
      { type: "h2", text: "When an implant is the right answer" },
      {
        type: "p",
        text: "An implant is the only option that replaces the root as well as the crown, which is why it is the only one that keeps the bone loaded and stops it shrinking. It also leaves the neighbouring teeth entirely alone. If the teeth either side of your gap are healthy and untouched, filing them down to carry a bridge means damaging two sound teeth to fix one missing one.",
      },
      {
        type: "p",
        text: "The trade-offs are cost, and time. Three to six months pass between placing the post and fitting the crown, because the bone has to fuse to the titanium. You are not toothless in the interim (a temporary is provided), but it is not a quick solution, and it is the wrong choice if you need the gap filled before a wedding in six weeks.",
      },
      { type: "h2", text: "When a bridge makes more sense" },
      {
        type: "p",
        text: "A bridge becomes the sensible option when the teeth either side of the gap are already heavily filled or already crowned. In that case they need covering anyway, and using them to carry a bridge costs you nothing you had not already lost. It is also considerably faster (two appointments about ten days apart) and less expensive up front.",
      },
      {
        type: "p",
        text: "The downside is that a bridge ties three teeth together. If one abutment fails in ten years, the whole bridge usually comes off and is remade, and the failure is often decay underneath a crown margin where it was hard to clean. Bridges demand good cleaning under the false tooth, with floss threaders or interdental brushes, every day.",
      },
      { type: "h2", text: "When a denture is the right call" },
      {
        type: "p",
        text: "Partial dentures get dismissed too quickly. They are the right answer when several teeth are missing in different parts of the mouth, when the remaining teeth are not strong enough to carry a bridge, or when cost rules the other two out. A well-made partial restores chewing and appearance for a fraction of the price, and it can be added to later if more teeth are lost.",
      },
      {
        type: "p",
        text: "They are also the reasonable interim step. Some patients have a partial made while saving for implants, which is a perfectly sound plan as long as you understand the bone is still shrinking underneath it.",
      },
      {
        type: "callout",
        title: "If you are visiting from the UK",
        text: "Bridges and dentures both finish comfortably inside a three to four week trip. Implants do not, but they are routinely split across two visits, with the post placed on one trip and the crown fitted on the next. Tell us your travel pattern at the first appointment and we will plan around it rather than around a calendar.",
      },
      { type: "h2", text: "The question to ask yourself first" },
      {
        type: "p",
        text: "Ask what this tooth will have cost in ten years, rather than which option is cheapest today. A denture at 40,000 replaced twice is not obviously cheaper than an implant at 150,000 that is still in place. Equally, an implant is not automatically worth it for a back tooth in someone who chews comfortably without it. Both answers are legitimate. Choosing without being told the difference is not.",
      },
    ],
    faqs: [
      {
        q: "Do I have to replace a missing back tooth at all?",
        a: "Not always. If the tooth was the very last molar and the bite is stable, leaving it can be reasonable. But that is a judgement made after looking at how the opposing tooth is behaving, not a general rule. Over-eruption is the risk, and it is silent.",
      },
      {
        q: "How painful is an implant?",
        a: "The placement is done under local anaesthetic and most patients report it as easier than the extraction that preceded it. Expect some soreness and swelling for two to three days, managed with ordinary painkillers.",
      },
      {
        q: "Can I get an implant if the tooth has been missing for years?",
        a: "Usually, but the bone will have shrunk, and grafting may be needed first, which adds cost and several months. This is the main reason we suggest deciding about replacement early rather than after a decade.",
      },
      {
        q: "Will a bridge or denture look obvious?",
        a: "A well-made one should not. Shade matching is done against your own teeth, and the difficulty is nearly always the gum line rather than the tooth. Ask to see the try-in stage before anything is finalised; that is what it is for.",
      },
      {
        q: "How long do implants last?",
        a: "Studies consistently report high survival rates beyond ten and fifteen years. The variables that matter most are smoking, uncontrolled diabetes and cleaning. An implant can develop the equivalent of gum disease around it and be lost that way.",
      },
    ],
    relatedServices: ["dental-implants-mirpur", "dental-crowns-and-bridges-mirpur", "dentures-mirpur"],
  },

  {
    slug: "braces-vs-clear-aligners-in-pakistan",
    title: "Braces or clear aligners: choosing orthodontic treatment",
    h1: "Braces vs Clear Aligners in Pakistan: Price and Which to Choose",
    // Search Console, Aug–Nov 2026: 127 impressions at position 8.4, and the
    // queries are about price ("aligners vs braces cost in pakistan",
    // "metallic braces price", "dental braces price", "clear braces cost",
    // "braces cost in kashmir"). The old description had no price in it. The
    // description's figures come from the table below; keep them in step.
    metaTitle: "Braces Price in Pakistan 2026: Metal, Ceramic vs Aligners",
    metaDescription:
      "Metal braces PKR 50,000–150,000, ceramic 90,000–200,000, clear aligners 150,000–400,000+. How long each takes, what it can fix, and the retainer cost.",
    excerpt:
      "Aligners are not simply a nicer version of braces, and there are cases they cannot treat. What each option does well, what it costs in Pakistan, and why the retainer matters as much as the treatment.",
    datePublished: "2026-09-21",
    dateModified: "2026-12-10",
    readingMinutes: 9,
    blocks: [
      {
        type: "p",
        text: "In Pakistan in 2026, metal braces typically cost PKR 50,000 to 150,000 for a full course, ceramic braces 90,000 to 200,000, and clear aligners 150,000 to 400,000 or more. Aligners cost two to three times as much as metal braces, and they cannot treat every case. The table below compares cost, treatment time and what each option can correct.",
      },
      {
        type: "table",
        head: ["", "Metal braces", "Ceramic braces", "Clear aligners"],
        rows: [
          ["Typical cost (PKR)", "50,000 – 150,000", "90,000 – 200,000", "150,000 – 400,000+"],
          ["Visibility", "Visible", "Subtle", "Nearly invisible"],
          ["Typical duration", "12 – 24 months", "12 – 24 months", "6 – 18 months for suitable cases"],
          ["Removable", "No", "No", "Yes, and that is the risk"],
          ["Visit frequency", "Every 4 – 6 weeks", "Every 4 – 6 weeks", "Every 6 – 10 weeks"],
          ["Handles complex cases", "Yes, all of them", "Yes, nearly all", "Mild to moderate only"],
        ],
        caption: "Indicative ranges for private clinics in Pakistan, 2026. Case complexity moves these figures more than anything else.",
      },
      {
        type: "p",
        text: "Most people arriving for an orthodontic consultation have already decided they want clear aligners and are hoping to be told they are a candidate. Often they are. But aligners and braces move teeth by different mechanics, and the difference decides some cases outright.",
      },
      { type: "h2", text: "The options" },
      { type: "h3", text: "Metal braces" },
      {
        type: "p",
        text: "Brackets bonded to the front of each tooth, joined by a wire that is adjusted every four to six weeks. Unfashionable, visible, and still the most capable appliance there is. Nothing else moves teeth as precisely in as many directions, and nothing else handles a severely crowded or rotated case as reliably. They are also the least expensive option by a clear margin.",
      },
      { type: "h3", text: "Ceramic braces" },
      {
        type: "p",
        text: "Mechanically the same as metal, with tooth-coloured brackets. Considerably less visible at conversational distance. They cost more, are slightly bulkier, and the brackets are more brittle, which matters if you play sport or eat a lot of hard food.",
      },
      { type: "h3", text: "Clear aligners" },
      {
        type: "p",
        text: "A sequence of removable transparent trays, each worn about two weeks, each moving the teeth a fraction further. Nearly invisible, removable for eating and cleaning, and far more comfortable than brackets. They are also entirely dependent on you wearing them 20 to 22 hours a day. Treatment that stalls with aligners almost always stalls for that reason.",
      },
      { type: "h2", text: "What aligners cannot do well" },
      {
        type: "p",
        text: "This is the part that tends to be glossed over. Aligners grip the crown of the tooth and tip it. Braces engage the tooth through a bracket and wire, which gives control over the root as well. That difference shows up in specific movements:",
      },
      {
        type: "ul",
        items: [
          "Large rotations, particularly of round teeth such as premolars and canines",
          "Moving a tooth bodily through bone rather than tipping it",
          "Closing large extraction spaces",
          "Significant bite corrections where the jaws themselves are mismatched",
          "Bringing down a tooth that has not erupted",
        ],
      },
      {
        type: "p",
        text: "Many of these can be managed with attachments bonded to the teeth, elastics, or a hybrid approach that starts with braces and finishes with aligners. What should worry you is a clinic that says yes to aligners before taking X-rays and impressions. The answer is not knowable from looking at your front teeth.",
      },
      { type: "h2", text: "The cost question, properly framed" },
      {
        type: "p",
        text: "Aligners are two to three times the price of metal braces in Pakistan, and the gap is mostly laboratory and licensing cost rather than clinical time. Whether that is worth it is a personal judgement. For an adult in a client-facing job, eighteen months without visible brackets has real value. For a fourteen-year-old, it usually does not, and the compliance requirement makes them a worse clinical bet.",
      },
      {
        type: "p",
        text: "Orthodontics is nearly always paid across the course of treatment rather than up front, which makes the monthly difference smaller than the headline figures suggest. Ask for the schedule in writing before starting.",
      },
      {
        type: "p",
        text: "At The Dental Lounge in Mirpur, braces cost PKR 90,000 to 200,000 for a full course and clear aligners PKR 110,000 to 200,000, with a review every three weeks. The figure for your own teeth depends on the case, and it comes in writing after X-rays and an orthodontic assessment, before anything is fitted.",
      },
      { type: "h2", text: "What a complete braces quote should include" },
      {
        type: "ul",
        items: [
          "The assessment, X-rays and impressions or scans used to plan the treatment",
          "The braces or the full set of aligners, including any refinement aligners",
          "Every adjustment or review visit for the whole course, not only the first few",
          "Repairs for a bracket that comes loose, and whether those are charged separately",
          "Retainers at the end, and the cost of replacing one if it is lost or broken",
          "Any fillings, scaling or extractions needed before treatment can start",
        ],
      },
      {
        type: "p",
        text: "Two quotes that leave out different items on that list cannot be compared on the headline figure. Ask each clinic for the total from the first appointment to the day the retainer is fitted.",
      },
      { type: "h2", text: "The stage everyone forgets: retainers" },
      {
        type: "callout",
        title: "Teeth move back. All of them, forever.",
        text: "Orthodontic relapse is the default behaviour of teeth, and it does not mean treatment failed. Retainers are the part that makes the previous eighteen months permanent, and they are needed indefinitely, not for six months.",
      },
      {
        type: "p",
        text: "Expect either a fixed wire bonded behind the front teeth, a removable retainer worn at night, or both. Ask at the consultation what the retention plan is and what it costs, because a quote that excludes retainers is not a complete quote.",
      },
      { type: "h2", text: "Before any orthodontics starts" },
      {
        type: "p",
        text: "Teeth cannot be moved through unhealthy gums, and decay under a bracket is a miserable problem to fix mid-treatment. Any active gum disease is treated first, and any cavities are filled first. If you use paan or chhaliya, that conversation happens before treatment rather than during it, because restricted mouth opening makes orthodontics considerably harder.",
      },
      {
        type: "p",
        text: "One practical point for families abroad: orthodontics is the one treatment that does not split neatly across visits home. Regular adjustments are not a formality (we review braces every three weeks), and a fixed appliance left untended for a year causes damage rather than merely stalling. If you cannot attend adjustments, aligners with longer review intervals are sometimes workable, but that is a decision to make at the start.",
      },
    ],
    faqs: [
      {
        q: "Am I too old for braces?",
        a: "No. Teeth move at any age. Adult treatment is slower than in a teenager because the bone remodels more slowly, but it works. Many orthodontic patients are now adults, often treated with aligners.",
      },
      {
        q: "How much do braces cost in Pakistan?",
        a: "Published ranges run roughly 50,000 to 150,000 PKR for metal braces and 90,000 to 200,000 for ceramic, with clear aligners from about 150,000 upwards. Complexity and treatment length move these figures more than the clinic does.",
      },
      {
        q: "How much do braces cost in Mirpur, Azad Kashmir?",
        a: "At The Dental Lounge, braces cost PKR 90,000 to 200,000 for a full course and clear aligners PKR 110,000 to 200,000. The total for your case, including retainers, is given in writing after X-rays and an assessment, before anything is fitted.",
      },
      {
        q: "Are retainers included in the price of braces?",
        a: "Not always, which is why it is the first thing to ask. Retainers are needed indefinitely once the braces come off, so a quote without them is not the full cost of treatment.",
      },
      {
        q: "Do braces hurt?",
        a: "The first few days after fitting and the day or two after each adjustment are achy rather than sharply painful, and ordinary painkillers handle it. Soft food for two days after each visit helps.",
      },
      {
        q: "Can I switch from aligners to braces partway through?",
        a: "Yes, and it is not unusual if a case turns out to need movements aligners handle poorly. Ask before starting what happens, and what it costs, if the plan needs to change.",
      },
      {
        q: "Will I need teeth taken out?",
        a: "Sometimes, where there is not enough room in the arch for the teeth to line up. It is a decision made from X-rays and measurements, not from appearance, and there is usually more than one legitimate plan. Ask what the alternative is and what it trades off.",
      },
    ],
    relatedServices: ["braces-and-orthodontics-mirpur", "general-dentistry-mirpur", "cosmetic-dentistry-mirpur"],
  },

  {
    slug: "bleeding-gums-and-gum-disease",
    title: "Why your gums bleed when you brush",
    h1: "Why Your Gums Bleed When You Brush",
    metaTitle: "Bleeding Gums & Gum Disease | Dentist Mirpur AJK",
    metaDescription:
      "Bleeding gums are not normal and not caused by brushing too hard. What gingivitis and periodontitis are, which stage can still be reversed, and when to be seen.",
    excerpt:
      "Gum disease is the most common reason adults lose teeth, and it is painless until late. The early stage reverses completely and the later stage does not, which is why the difference matters.",
    datePublished: "2026-09-21",
    dateModified: "2026-09-21",
    readingMinutes: 7,
    blocks: [
      {
        type: "p",
        text: "If your hands bled every time you washed them you would not conclude that you were washing too hard. Gums are the one part of the body where people reach for that explanation, and it is almost always wrong. Healthy gums do not bleed when brushed. Bleeding means inflammation, and inflammation means bacteria sitting somewhere the brush is not reaching.",
      },
      {
        type: "callout",
        title: "The counter-intuitive part",
        text: "The instinct is to brush that area more gently, or avoid it. That makes it worse, because the plaque causing the inflammation stays put. Cleaning the area properly usually stops the bleeding within one to two weeks.",
      },
      { type: "h2", text: "Two stages, and only one of them reverses" },
      { type: "h3", text: "Gingivitis: the reversible stage" },
      {
        type: "p",
        text: "Plaque sitting along the gum line irritates the gum. It becomes red, slightly swollen and bleeds when disturbed. Nothing has yet been lost. Remove the plaque properly, including between the teeth, and the gum returns to full health with no lasting damage. This stage is extremely common and entirely fixable.",
      },
      { type: "h3", text: "Periodontitis: the stage that does not reverse" },
      {
        type: "p",
        text: "Left long enough, the inflammation moves below the gum line and begins destroying the bone holding the tooth in. Pockets form between tooth and gum, plaque hardens into tartar inside them where no brush can reach, and the bone recedes. Treatment can halt this and keep the teeth for decades, but the bone already lost does not grow back.",
      },
      {
        type: "ul",
        items: [
          "Gums that bleed when brushing or eating",
          "Persistent bad breath or a bad taste that returns quickly after brushing",
          "Gums that look receded, or teeth that look longer than they used to",
          "Sensitivity at the gum line, where root surface is now exposed",
          "Teeth that feel slightly loose, or that have drifted or spaced out",
          "A gum that is tender to press, or that releases pus",
        ],
      },
      {
        type: "p",
        text: "The last three are late signs. The first two are the ones to act on, and they are the ones most easily dismissed.",
      },
      { type: "h2", text: "Why this matters more here than the average" },
      {
        type: "p",
        text: "Two local factors raise the stakes. The first is diabetes. Pakistan has one of the highest rates in the world, and the relationship with gum disease runs in both directions. Diabetes makes gum disease more severe and harder to control, and untreated gum disease makes blood sugar harder to manage. If you are diabetic, gum health is part of managing the diabetes, not a separate matter.",
      },
      {
        type: "p",
        text: "The second is paan, chhaliya, gutka and naswar, all of which are common across Mirpur District and all of which damage gum tissue directly while masking bleeding. Smoking does the same: nicotine constricts the small blood vessels in the gum, so a smoker's gums often bleed less than a non-smoker's while the disease underneath progresses faster. Absence of bleeding is not reassurance in a smoker.",
      },
      { type: "h2", text: "What treatment actually involves" },
      {
        type: "p",
        text: "For gingivitis: a scale and polish to remove the hardened deposits, and a specific conversation about cleaning between the teeth, which is where nearly all of this starts. A toothbrush cleans three of the five surfaces of a tooth. Floss or interdental brushes clean the other two, and those two are where gum disease begins.",
      },
      {
        type: "p",
        text: "For periodontitis: deep cleaning below the gum line, usually under local anaesthetic and usually across two or more visits, one section of the mouth at a time. Afterwards, reviews every three to four months rather than every six, because the pockets recolonise. It is a condition managed rather than cured, and managed well it need never cost you a tooth.",
      },
      { type: "h2", text: "What to do between now and an appointment" },
      {
        type: "ol",
        items: [
          "Brush twice daily for two full minutes with a fluoride toothpaste, angling the bristles into the gum line rather than scrubbing across it",
          "Clean between every tooth once a day, with interdental brushes if the gaps take them and floss if they do not",
          "Expect some bleeding for the first week or two as you start, and keep going; it should settle rather than worsen",
          "Spit, do not rinse, so fluoride stays on the teeth",
          "If bleeding has not improved after two weeks of thorough cleaning, that needs looking at rather than more effort",
        ],
      },
      {
        type: "p",
        text: "Mouthwash is not a substitute for any of the above. Chlorhexidine rinses have a real short-term role after treatment, but used long-term they stain teeth and are no replacement for physically removing plaque.",
      },
    ],
    faqs: [
      {
        q: "Is it normal for gums to bleed a little when brushing?",
        a: "No. Common, but not normal. Healthy gums do not bleed when brushed. It is the earliest and most reliable sign of gum inflammation, and at that stage it reverses completely.",
      },
      {
        q: "Am I brushing too hard?",
        a: "Aggressive brushing damages gums and abrades roots, so it is worth correcting, but it is rarely the cause of bleeding. If one area bleeds and the rest does not, that area has plaque, not excess pressure.",
      },
      {
        q: "Can gum disease be cured?",
        a: "Gingivitis, yes, completely. Periodontitis, no: the bone already lost does not return. It can be stabilised indefinitely with treatment and regular maintenance, which is why catching it early matters so much.",
      },
      {
        q: "Does gum disease cause bad breath?",
        a: "It is one of the most common causes. Bacteria in gum pockets produce sulphur compounds, and no amount of mouthwash addresses it while the pockets remain.",
      },
      {
        q: "Will my teeth fall out?",
        a: "Untreated advanced periodontitis is the leading cause of tooth loss in adults. Treated and maintained, most people keep their teeth for life. The determining factor is when it is caught, not how bad it looks today.",
      },
    ],
    relatedServices: ["teeth-cleaning-and-scaling-mirpur", "general-dentistry-mirpur", "dental-implants-mirpur"],
  },

  {
    // Search Console, Aug–Nov 2026: "root canal cost" (position 10) and "rct
    // dental price" (7) reached the site once each, with no page built for
    // them. Single-treatment cost pages rank separately from the general
    // price-list results, so this is its own page rather than a section of
    // the cost guide. Every figure is a range already published on this site
    // (cost guide table, missing-tooth guide); totals are sums of those
    // ranges. Keep them in step if the source tables change.
    slug: "root-canal-cost-in-pakistan",
    title: "What a root canal costs in Pakistan, and what changes the price",
    h1: "Root Canal Cost in Pakistan (2026): What You Will Actually Pay",
    metaTitle: "Root Canal Cost in Pakistan 2026: RCT Price by Tooth",
    metaDescription:
      "Root canal (RCT) in Pakistan costs PKR 7,000–25,000 per tooth, plus a crown on back teeth. Our price in Mirpur AJK: 8,000–15,000. What to ask first.",
    excerpt:
      "Why one root canal costs three times another, the crown that is usually left out of the quote, and how root canal compares with extraction once you count what comes after.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-10",
    readingMinutes: 7,
    blocks: [
      {
        type: "p",
        text: "A root canal at a private clinic in Pakistan typically costs PKR 7,000 to 25,000 per tooth in 2026. Where your tooth falls in that range depends mostly on how many canals it has: a front tooth with one canal sits at the low end, a molar with three or four at the top. A back tooth usually needs a crown afterwards, which is a separate PKR 15,000 to 60,000, so the realistic total for a molar is often more than double the root canal alone.",
      },
      {
        type: "callout",
        title: "How to read these numbers",
        text: SOURCED + " The figure for your own tooth can only be given after an X-ray shows the roots.",
      },
      { type: "h2", text: "Root canal price by tooth" },
      {
        type: "table",
        head: ["Tooth", "Usual number of canals", "Where it tends to fall in PKR 7,000 – 25,000"],
        rows: [
          ["Front teeth (incisors and canines)", "Usually 1", "Lower end"],
          ["Premolars", "1 or 2", "Middle"],
          ["Molars", "3 or 4, occasionally more", "Upper end"],
          ["Redoing an earlier root canal", "Any", "Usually more than a first root canal on the same tooth"],
        ],
        caption: "Indicative ranges for private clinics in Pakistan, 2026. Curved or narrowed canals move a tooth up the range.",
      },
      {
        type: "p",
        text: "Each canal has to be found, cleaned, shaped and sealed along its full length, so the work scales with the number of canals and how hard they are to follow. A lower molar with curved roots can take twice the chair time of a straight upper incisor, and the price reflects that.",
      },
      { type: "h2", text: "What the headline price often leaves out" },
      {
        type: "ul",
        items: [
          "X-rays before and after treatment; some clinics include them, some charge separately",
          "The crown on a back tooth, PKR 15,000 to 60,000 depending on the material",
          "A core build-up or post where little of the tooth is left to hold a crown",
          "An extra visit with a medicated dressing if the tooth has an active abscess",
        ],
      },
      {
        type: "p",
        text: "Ask one question and the rest follows: what is the total to finish this tooth, from today until it is back in use? Also ask whether the quote is for the whole tooth or for each visit, so that an extra dressing appointment does not change the price.",
      },
      { type: "h2", text: "Why a back tooth usually needs a crown" },
      {
        type: "p",
        text: "A root-treated molar has lost its nerve and blood supply, and usually a good deal of its structure to the decay that caused the problem. It becomes more brittle, and molars take the heaviest chewing load in the mouth. Without a crown, a root-treated molar is at real risk of cracking, often in a way that cannot be repaired, and the root canal is wasted.",
      },
      {
        type: "p",
        text: "Front teeth are different. They carry less load, and many can be restored with a filling after the root canal rather than a crown, which keeps the total close to the root canal fee alone. Porcelain-fused-to-metal crowns are usually the less expensive option; zirconia and all-ceramic cost more.",
      },
      { type: "h2", text: "Root canal or extraction: comparing the real cost" },
      {
        type: "table",
        head: ["Option", "Cost (PKR)", "What follows"],
        rows: [
          ["Root canal and crown on a molar", "22,000 – 85,000", "The tooth stays, and the teeth around it stay where they are"],
          ["Extraction only", "2,000 – 10,000", "A gap; neighbouring teeth drift and the opposing tooth over-erupts over the years"],
          ["Extraction, then an implant", "82,000 – 210,000", "Surgery and three to six months before the crown goes on"],
          ["Extraction, then a bridge", "47,000 – 190,000", "The two teeth either side are filed down to carry it"],
        ],
        caption: "Totals add the published ranges for each step: root canal, crown, extraction, implant and three-unit bridge.",
      },
      {
        type: "p",
        text: "On the day, extraction is always the cheapest option. Over a few years it often is not, because a missing back tooth usually ends up being replaced. Even so, extraction is sometimes the right answer: a tooth with a cracked root, too little structure left to hold a crown, or severe bone loss around it may not be worth saving. A good clinic will tell you which case you are in rather than defaulting to either.",
      },
      { type: "h2", text: "Questions that tell you more than the price" },
      {
        type: "ol",
        items: [
          "Will you take an X-ray afterwards to check the canals are sealed to the end of the root?",
          "How will the tooth be kept dry during treatment? A rubber dam is the recognised standard.",
          "Will this tooth need a crown, and what is the total including it?",
          "What happens if the tooth flares up after treatment?",
          "If an earlier root canal has failed: why did it fail, and can it be redone?",
        ],
      },
      {
        type: "callout",
        title: "Visiting from the UK",
        text: "A root canal on its own usually takes one or two visits and fits easily into a two-week trip. A root canal followed by a crown on the same tooth needs around three weeks, because the crown is made in a laboratory between appointments. Tell the clinic your return date at the first visit.",
      },
      { type: "h2", text: "Root canal cost in Mirpur" },
      {
        type: "p",
        text: "At The Dental Lounge on Fazal Chowk, a root canal is PKR 8,000 to 15,000 per tooth and a crown PKR 5,000 to 45,000, so a back tooth that needs both comes to roughly PKR 13,000 to 60,000. The price for your tooth is given in writing after the X-ray and before treatment starts, with the crown included if the tooth will need one.",
      },
      {
        type: "links",
        title: "Related pages",
        items: [
          {
            href: "/services/root-canal-treatment-mirpur",
            label: "Root canal treatment at The Dental Lounge",
            note: "What happens at the appointment, aftercare, and patient reviews.",
          },
          {
            href: "/guides/dental-treatment-cost-in-pakistan-2026",
            label: "Prices for 11 common dental treatments in Pakistan",
          },
          {
            href: "/guides/toothache-emergency-what-to-do",
            label: "Toothache now? What to do before you can see a dentist",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How much is a root canal on a front tooth in Pakistan?",
        a: "Front teeth usually have a single canal, so they sit at the lower end of the PKR 7,000 to 25,000 range. Many front teeth can be finished with a filling afterwards instead of a crown, which keeps the total down.",
      },
      {
        q: "What does a root canal with a crown cost in Pakistan?",
        a: "Adding the two published ranges gives roughly PKR 22,000 to 85,000 for a back tooth. At The Dental Lounge in Mirpur it comes to about PKR 13,000 to 60,000. The number of canals and the crown material account for most of the difference.",
      },
      {
        q: "Why does redoing a root canal cost more?",
        a: "The old filling material has to be removed from the canals before they can be cleaned again, and the reason the first treatment failed, such as a missed canal, a leak or a crack, has to be found. It takes longer and needs more care than a first root canal.",
      },
      {
        q: "Is a root canal painful?",
        a: "The treatment is done under local anaesthetic, and most patients compare it to having a filling. The severe pain people associate with root canals is the infection, which is what the treatment removes.",
      },
      {
        q: "Is it cheaper to pull the tooth out?",
        a: "On the day, yes: an extraction is generally PKR 2,000 to 10,000. But replacing a back tooth later with an implant or bridge costs far more than the root canal and crown would have, so compare the total over the next few years rather than today's fee.",
      },
    ],
    relatedServices: ["root-canal-treatment-mirpur", "dental-crowns-and-bridges-mirpur", "tooth-extraction-mirpur"],
  },
];

/**
 * Newest first, for the blog index. GUIDES keeps its authored order for
 * generateStaticParams and the sitemap, where order carries no meaning.
 */
export const GUIDES_BY_DATE = [...GUIDES].sort(
  (a, b) => Date.parse(b.datePublished) - Date.parse(a.datePublished),
);

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Guides that discuss a treatment — linked from that service page. */
export const guidesForService = (serviceSlug: string) =>
  GUIDES_BY_DATE.filter((g) => g.relatedServices.includes(serviceSlug));

/**
 * "Read next" for the foot of a guide: guides sharing the most treatments
 * first, then newest. Keeps a reader on the site instead of bouncing back to
 * the results page.
 */
export function relatedGuides(guide: Guide, count = 3) {
  const shared = (g: Guide) =>
    g.relatedServices.filter((s) => guide.relatedServices.includes(s)).length;
  return GUIDES_BY_DATE.filter((g) => g.slug !== guide.slug)
    .map((g, i) => ({ g, score: shared(g), i }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, count)
    .map(({ g }) => g);
}

/** Stable in-page anchor for a guide heading. */
export const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
