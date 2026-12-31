export const lessons = {
  "online-bba": [
    "A campus café can sell out and still lose money. Start by separating sales revenue from operating costs.",
    "Contribution per cup equals the selling price minus the cost of ingredients and packaging. It pays fixed costs first.",
    "A cup sells for ₹50 and costs ₹30 to make. Work out how many cups cover a daily stall rent of ₹600.",
    "What remains after selling 40 cups, assuming no other costs?",
    "Each cup contributes ₹20. Thirty cover rent. Forty contribute ₹800, leaving ₹200 after rent."
  ],
  "online-bca": [
    "A library search accepts a title, checks the catalogue and returns matching books. These are the input, processing and output stages.",
    "Normalising text means converting different representations to a common form. Trim extra spaces and compare both titles in lowercase.",
    "Write pseudocode to find the title River in a list containing RIVER, Riverbank and The River.",
    "Which titles match if you use equality instead of a substring search?",
    "Only RIVER matches after normalisation. The other two contain extra characters."
  ],
  "online-mba": [
    "A delivery team receives more orders than it can ship. Map each stage before deciding where to add staff.",
    "The bottleneck is the stage with the lowest capacity. It limits total output when every order passes through it.",
    "Picking handles 60 orders per hour, packing 35 and dispatch 50. Sketch the queue after one hour at full demand.",
    "If packing capacity rises to 55, which stage limits output?",
    "Dispatch becomes the constraint at 50 orders per hour. Improving picking alone would have left the original limit unchanged."
  ],
  "online-mca": [
    "Design a database for students who enrol in several courses. Each course can also have several students.",
    "A junction table stores one row per student and course pair. The two IDs together can identify a unique enrolment.",
    "Create sample rows for A and B studying maths, with B also taking computing. Count students per course.",
    "What prevents the same student from enrolling in the same course twice in one term?",
    "Use a unique constraint on student ID, course ID and term. A later term can then have a separate record."
  ],
  "online-mcom": [
    "A business can make a credit sale today and collect the cash next month. Keep the two events separate in your records.",
    "An unpaid invoice creates a receivable. Collecting payment increases cash and reduces that receivable.",
    "Record a ₹9,000 credit sale and a later payment of ₹4,000. Draw columns for cash received and amount outstanding.",
    "Does the payment create another sale?",
    "No. It settles part of the original invoice. The remaining receivable is ₹5,000."
  ],
  "online-msc": [
    "A useful research question specifies what changes and what you will measure. Consider the effect of light on a solar panel.",
    "Control variables help isolate an effect. Keep panel angle, temperature and measurement time consistent when varying light.",
    "Plan three repeated readings at each light level. Make a table with units and space for the mean.",
    "Why keep the original readings after calculating the mean?",
    "The raw values show variation and unusual readings that the mean can conceal."
  ],
  "online-ma-english": [
    "Read this line twice. The station clock swallowed the last minute of summer. Notice the difference between the event and the mood.",
    "Personification gives a nonhuman object a human action. The verb swallowed makes time feel active and irreversible.",
    "Rewrite the sentence from the perspective of someone eager to leave. Change the verb and one sensory detail.",
    "How would replacing swallowed with released change the tone?",
    "Released suggests freedom or relief. A convincing interpretation connects the chosen word to the speaker’s situation."
  ],
  "online-ma-journalism": [
    "Imagine a new bus service connecting campus to the station. Identify the people affected before writing your lead.",
    "Separate a confirmed fact from a prediction. A timetable can establish departures, but a shorter commute needs evidence.",
    "Draft a 30-word lead with a start date, route and attribution. List two questions for commuters.",
    "Can a single interview establish that every commuter saves time?",
    "No. Attribute the experience to that person and seek journey data across different times of day."
  ],
  "online-msw": [
    "A student centre wants to improve access to evening study spaces. Start by listening to commuters and resident students separately.",
    "A needs assessment distinguishes a barrier from a proposed solution. Late closing hours may help some students while transport remains a barrier for others.",
    "Write three open questions about study routines that do not ask for names or addresses.",
    "How could you include students who cannot attend an evening meeting?",
    "Offer daytime sessions and an anonymous written option. Compare which groups each method reaches."
  ],
  "dual-digital-marketing": [
    "Follow a learner from seeing an open-day invitation to registering. Treat each step as a measurable event.",
    "Click-through rate divides clicks by impressions. Registration conversion divides registrations by visitors.",
    "A campaign produces 2,000 impressions, 100 visits and 20 registrations. Calculate both rates assuming one visit per click.",
    "Which denominator measures the landing page’s performance?",
    "Use 100 visitors. Registration conversion is 20%, while the invitation click-through rate is 5%."
  ],
  "dual-finance": [
    "Build a cash schedule for a student club. A promised sponsorship and money already in the bank affect different dates.",
    "Closing cash equals opening cash plus receipts minus payments. Carry each closing balance into the next period.",
    "Start with ₹3,000. Pay ₹2,400 this week and collect ₹2,000 next week. Make two weekly rows.",
    "Can the club pay an extra ₹800 this week from available cash?",
    "Only ₹600 remains this week. The receipt next week arrives too late to cover the ₹200 gap."
  ],
  "dual-computing": [
    "A timetable app needs a clear rule for overlapping classes. Agree on whether one class may begin exactly when another ends.",
    "With end times excluded, intervals overlap when each starts before the other ends.",
    "Test 9–10 against 10–11, 9:30–10:30 and 8–12. Write the expected result before coding.",
    "Which pair tests the exact boundary?",
    "9–10 and 10–11 touch without overlap. The other two intervals both overlap the original class."
  ],
  "free-ai": [
    "A classifier routes support messages to admissions or technical support. Its output is a prediction that can be checked against labelled examples.",
    "Keep evaluation examples separate from training examples. Otherwise the apparent score may reflect memorisation.",
    "Label ten fictional enquiries and predict which are ambiguous. Write a rule for forwarding uncertain messages to a person.",
    "Why might 90% accuracy still be unhelpful?",
    "If nine out of ten messages are about admissions, always guessing admissions scores 90% and misses every technical issue."
  ],
  "free-hospitality": [
    "A visitor arrives before a reserved room is ready. The first task is to acknowledge the delay and confirm what they need.",
    "A useful handover records the request, the person responsible and the time of the next update.",
    "Write a short response offering a waiting area and a specific update time without promising an unconfirmed room.",
    "What should the next shift know?",
    "Record what was offered, what the visitor accepted and who will follow up. Leave out unrelated personal details."
  ],
  "free-marketing": [
    "Two groups can value the same product differently. A commuter might choose a course for timing while a beginner values guided practice.",
    "A positioning statement names an audience, a need and a benefit supported by evidence.",
    "Write separate invitations to an evening workshop for commuters and beginners. Keep the actual workshop details identical.",
    "Which promise is easier to verify, flexible learning or live sessions at 7 pm?",
    "The specific session time can be checked against a schedule. Explain flexibility through concrete options."
  ],
  "free-gst": [
    "Read a practice invoice by identifying the quantity, unit price, taxable value and tax amount.",
    "For a calculation exercise, multiply the taxable value by the supplied percentage. Use the rate given in the exercise.",
    "Use a fictional 10% rate on three items priced at ₹200 each. Show the subtotal and tax separately.",
    "What total should appear on the practice invoice?",
    "The subtotal is ₹600, the example tax is ₹60 and the total is ₹660. This exercise does not specify the applicable rate for any product."
  ],
  "free-excel": [
    "Set up a sheet with one row per expense and columns for date, category and amount. Keep numbers separate from currency labels.",
    "SUM adds a range. SUMIF adds only the values whose corresponding category matches your criterion.",
    "Enter Travel, Books and Travel in B2:B4 and 120, 500 and 80 in C2:C4. Try =SUMIF(B2:B4, B2, C2:C4).",
    "What should the formula return, and how can you check it?",
    "The two travel amounts total 200. Filter the category column to Travel and compare the visible rows."
  ]
};
