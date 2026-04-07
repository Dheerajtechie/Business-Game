export const MODULES = [
  {
    id: "mindset",
    title: "Entrepreneur Mindset",
    emoji: "🧠",
    color: "#f59e0b",
    description: "Think like a founder. Build mental toughness.",
    xpReward: 200,
    lessons: [
      {
        id: "m1",
        title: "Why Most People Never Start",
        content: `**Fear is the #1 killer of businesses.** Most people spend their entire lives saying "someday I'll start a business." Someday never comes.\n\nThe truth: **You don't need to be ready. You need to start.**\n\nRatan Tata failed many times. Dhirubhai Ambani started selling bhajias. Every great Indian entrepreneur started with nothing but a burning desire.\n\n**The Entrepreneur Mindset requires:**\n\n**1. Comfort with uncertainty**\nYou will never have all the information. Successful founders make decisions with 60-70% information and learn the rest along the way.\n\n**2. High pain tolerance**\nSleep deprivation, rejection, failure, financial stress — these are not exceptions in entrepreneurship. They are the curriculum.\n\n**3. Obsession with problems, not solutions**\nBad entrepreneurs fall in love with their idea. Great entrepreneurs fall in love with the PROBLEM.\n\n**4. Execution bias**\nIn India, everyone has ideas. The streets of Mumbai are full of ideas. What's rare is the person who executes.\n\n**India-specific reality:**\n- 90% of Indian startups fail within 5 years\n- The ones that survive are not the smartest — they're the most persistent\n- Jugaad (frugal innovation) is a superpower, not a limitation\n- Your network (जुगाड़) matters more than your degree`,
        keyPoints: ["Start before you're ready", "Fall in love with the problem, not the idea", "Jugaad is a superpower", "Persistence > Intelligence"],
        quiz: [
          { q: "What is Jugaad?", options: ["A government scheme", "Frugal innovation / resourceful solution", "A type of business loan", "An MSME certificate"], correct: 1, explanation: "Jugaad means finding a clever, low-cost solution with whatever resources are available. It's a uniquely Indian innovation mindset." },
          { q: "What do great entrepreneurs fall in love with?", options: ["Their product", "The solution", "The problem", "The money"], correct: 2, explanation: "Great entrepreneurs are obsessed with solving a real problem. The product/solution is just the vehicle." }
        ]
      },
      {
        id: "m2",
        title: "The 3 Types of Indian Entrepreneurs",
        content: `India has produced three distinct types of successful entrepreneurs. Understanding which type YOU are helps you pick the right path.\n\n**Type 1: The Vaishya (Traditional Business Family)**\nMarwaris, Gujaratis, Sindhis — communities with generations of business DNA. They think in terms of relationships, credit, and long-term trust.\n*Examples: Birla, Bajaj, Adani (started as commodity traders)*\n\n**Strategy:** Leverage family network, community lending (rotating credit), slow but steady expansion.\n\n**Type 2: The First-Generation Hustler**\nNo business background. Comes from a service family (government job, teacher, army). Has hunger but no safety net.\n*Examples: Dhirubhai Ambani, Narayana Murthy, Azim Premji*\n\n**Strategy:** Start small, reinvest every rupee, build credibility through results, not connections.\n\n**Type 3: The Educated Techie / Startup Founder**\nIIT/IIM graduate or returned NRI. Has access to VC funding, global networks, and English fluency.\n*Examples: Flipkart founders, Zepto founders, CRED's Kunal Shah*\n\n**Strategy:** Raise capital, grow fast, build for scale from day one.\n\n**Which one are you?**\nYour path forward depends on your starting point. There's no wrong answer — each has produced billionaires.`,
        keyPoints: ["Know your starting capital (social, financial, educational)", "Vaishya = relationships & trust", "First-gen hustler = hunger & reinvestment", "Techie = scale & capital"],
        quiz: [
          { q: "Dhirubhai Ambani is an example of which entrepreneur type?", options: ["Vaishya/Traditional", "First-Generation Hustler", "Educated Techie", "Government-backed"], correct: 1, explanation: "Ambani started with no business background, selling yarn, and built through sheer hustle and reinvestment." },
          { q: "Which community is historically known for Vaishya/traditional business in India?", options: ["Brahmins", "Kshatriyas", "Marwaris & Gujaratis", "Rajputs"], correct: 2, explanation: "Marwaris (Rajasthan) and Gujaratis have centuries-old business traditions with strong community networks and credit systems." }
        ]
      },
      {
        id: "m3",
        title: "Failure Is Data, Not Defeat",
        content: `**Every failure is a ₹ data point that would cost you crores later.**\n\nIndia's most successful companies were built on the bones of earlier failures:\n\n- **Sachin Bansal** (Flipkart) failed at several projects before building India's first unicorn\n- **Byju Raveendran** was rejected by every investor initially\n- **OYO's Ritesh Agarwal** dropped out, his first app failed, then he built a ₹70,000 crore company\n\n**The Right Way to Fail:**\n\n**1. Fail Fast, Fail Cheap**\nDon't spend ₹50 lakhs building something before testing if 10 people will pay ₹1000 for it.\n\n**2. Conduct a Post-Mortem**\nAfter every failure, ask: What assumption was wrong? What did I not know? What would I do differently?\n\n**3. Never Fail the Same Way Twice**\nRepeat failures mean you're not learning. One-time failures mean you're experimenting.\n\n**4. Separate Identity from Business**\nYour business failing doesn't make you a failure. Entrepreneurs who pivot and rebuild are the toughest breed.\n\n**Indian Reality Check:**\nIn India, failure still carries social stigma. Family pressure is immense. But this is changing — Mumbai, Bangalore, Delhi now celebrate second-time founders MORE than first-timers.`,
        keyPoints: ["Fail fast and cheap", "Every failure = data", "Post-mortem every failure", "Never fail the same way twice"],
        quiz: [
          { q: "What is a 'post-mortem' in business?", options: ["Closing a company", "Analysis of why something failed", "A government audit", "Bankruptcy filing"], correct: 1, explanation: "A business post-mortem is a structured review of what went wrong and why, so you can learn and avoid the same mistake." },
          { q: "What does 'Fail Fast, Fail Cheap' mean?", options: ["Give up quickly", "Test ideas with minimum investment before scaling", "Hire cheap employees", "Avoid taking risks"], correct: 1, explanation: "Test your assumptions with the least amount of money and time possible. Validate before you build big." }
        ]
      }
    ]
  },
  {
    id: "idea",
    title: "Finding Your Idea",
    emoji: "💡",
    color: "#10b981",
    description: "Discover, validate & sharpen your business idea.",
    xpReward: 250,
    lessons: [
      {
        id: "i1",
        title: "Finding Problems Worth Solving in India",
        content: `**India is a problem-goldmine.** If you're frustrated by something daily — millions of others are too.\n\n**The 5 Richest Problem Areas in India (2024):**\n\n**1. Agriculture & Rural Economy**\n- 60% of India works in agriculture\n- Massive inefficiency in supply chains (farmer gets ₹2 for tomatoes sold at ₹30 in cities)\n- Opportunities: AgriTech, cold storage, direct-to-consumer farm produce\n\n**2. Healthcare**\n- 1 doctor per 1,445 people (WHO recommends 1:1000)\n- 70% live in areas with no specialist doctors\n- Opportunities: Telemedicine, diagnostic AI, affordable generics, elder care\n\n**3. Education**\n- 250 million students, massive quality gap between urban/rural\n- NEET/JEE prep is a ₹58,000 crore industry\n- Opportunities: Vernacular learning, skilling, B2B edtech for schools\n\n**4. Financial Services**\n- 190 million unbanked adults\n- GST compliance is a nightmare for MSMEs\n- Opportunities: Micro-lending, insurance for gig workers, accounting SaaS\n\n**5. Logistics & Supply Chain**\n- India's logistics cost = 14% of GDP (global average = 8%)\n- Last-mile delivery still broken in Tier 2/3 cities\n- Opportunities: Hyperlocal delivery, EV logistics, warehouse tech\n\n**How to Find YOUR Idea:**\n1. What frustrates you daily?\n2. What do you complain about to friends?\n3. What do people in your community waste money on unnecessarily?\n4. What exists in USA/China that doesn't exist in India yet?\n5. What is a ₹10 solution to a ₹1000 problem?`,
        keyPoints: ["India = massive problem density", "Agri, Healthcare, Education, FinTech, Logistics = biggest opportunities", "Best ideas come from personal frustration", "Look for the India version of global solutions"],
        quiz: [
          { q: "India's logistics cost as % of GDP is approximately?", options: ["6%", "8%", "14%", "20%"], correct: 2, explanation: "India's logistics cost is ~14% of GDP vs 8% global average — a massive inefficiency and therefore opportunity." },
          { q: "How many unbanked adults are there in India approximately?", options: ["10 million", "50 million", "190 million", "500 million"], correct: 2, explanation: "India has ~190 million unbanked adults — the second largest in the world, creating huge fintech opportunity." }
        ]
      },
      {
        id: "i2",
        title: "Idea Validation — Don't Build Until You Sell",
        content: `**The biggest mistake Indian entrepreneurs make:** Spending 6 months and ₹5 lakhs building a product, then discovering nobody wants it.\n\n**The Golden Rule: Sell before you build.**\n\n**Validation Methods (cheapest to most expensive):**\n\n**Level 1: The ₹0 Validation**\n- Post in WhatsApp groups: "Would you pay ₹X for Y?"\n- Create a simple Google Form\n- Ask 20 strangers the problem exists and they want a solution\n- Look at Quora India, Reddit India for complaints about the problem\n\n**Level 2: The ₹5,000 Validation**\n- Create a landing page (free on Carrd.co)\n- Run ₹2,000 Facebook/Instagram ad to it\n- Count how many people click "Buy Now" or "Sign Up"\n- If <2% click, pivot. If >5%, you're onto something.\n\n**Level 3: The Pre-Sale Validation**\n- Tell 10 people your idea and ask them to pay you NOW (even ₹500)\n- If nobody pays, nobody wants it\n- If someone pays upfront without even seeing the product — you have product-market fit\n\n**The Painkiller vs Vitamin Test:**\n- **Painkiller**: Solves a problem people MUST solve (accounting, insurance, medical)\n- **Vitamin**: Nice to have (productivity apps, lifestyle products)\n- Painkillers are easier to sell. Vitamins need massive marketing budget.\n\n**India-specific validation tips:**\n- Test in your own city first\n- Talk to auto drivers, chai wallahs, kirana shop owners — they know real consumer behavior\n- Tier 2/3 city validation > Metro validation for massive scale`,
        keyPoints: ["Sell before you build", "₹0 validation first", "Painkiller vs Vitamin", "Pre-sales = strongest validation signal"],
        quiz: [
          { q: "What is a 'Painkiller' business vs 'Vitamin' business?", options: ["Medical vs wellness", "Solves urgent must-solve problem vs nice-to-have", "B2B vs B2C", "Product vs service"], correct: 1, explanation: "Painkiller = solves a problem people desperately need solved (tax filing, medical care). Vitamin = nice to have but not urgent (productivity tools, lifestyle apps)." },
          { q: "What is the strongest form of idea validation?", options: ["Getting 1000 likes on Instagram", "Pre-sales (people paying before the product exists)", "A positive survey result", "Getting featured in a newspaper"], correct: 1, explanation: "When someone hands you money before your product exists, that's the strongest possible signal of real demand." }
        ]
      },
      {
        id: "i3",
        title: "Business Models — How Will You Make Money?",
        content: `**An idea without a business model is a hobby.** You must know HOW you will make money.\n\n**The 10 Business Models in India:**\n\n**1. Product Sales (Direct)**\nSell physical goods. *Examples: D2C brands, local manufacturers, Mamaearth, boAt*\nMargins: 20-60%\n\n**2. SaaS (Software as a Service)**\nMonthly subscription software. *Examples: Zoho, Freshworks, Razorpay*\nMargins: 60-80%. Requires tech team.\n\n**3. Marketplace**\nConnect buyers and sellers, take a commission. *Examples: Flipkart, UrbanClap/Urban Company, Meesho*\nMargins: 5-20% commission\n\n**4. Aggregator**\nStandardize and brand a fragmented industry. *Examples: OYO (hotels), Ola (autos), Zomato (restaurants)*\nHard to build, massive scale.\n\n**5. Franchise**\nSell your system to others. *Examples: DTDC, Amul distributors, D-Mart model*\nLow capital, fast expansion.\n\n**6. Service Business (Agency/Consulting)**\nSell your skill/time. *Examples: CA firms, digital marketing agencies, law firms*\nEasiest to start, hardest to scale.\n\n**7. Distribution/Retail**\nBuy wholesale, sell retail. *Examples: Kirana stores, medical shops, FMCG distributors*\nLow margin but stable.\n\n**8. Subscription/Membership**\nPeople pay monthly/yearly. *Examples: Hotstar, Cure.fit, fitness apps*\nPredictable revenue.\n\n**9. Advertising**\nFree service, earn from ads. *Examples: Sharechat, news apps, YouTube channels*\nNeeds massive traffic.\n\n**10. Lending/Financial**\nBorrow cheap, lend at higher rate. *Examples: NBFCs, Bajaj Finance, KreditBee*\nHighly regulated.\n\n**For beginners: Start with Service → Build into Product**`,
        keyPoints: ["Know your revenue mechanism before starting", "Service → easiest to start", "SaaS → best margins at scale", "Marketplace → hardest but biggest"],
        quiz: [
          { q: "Which business model has the highest profit margins?", options: ["Retail/Distribution", "SaaS (Software Subscription)", "Marketplace", "Manufacturing"], correct: 1, explanation: "SaaS businesses can have 60-80% gross margins because software costs almost nothing to replicate after the initial build." },
          { q: "OYO uses which business model?", options: ["SaaS", "Direct Product Sales", "Aggregator", "Franchise"], correct: 2, explanation: "OYO is an aggregator — they standardize and brand a fragmented industry (budget hotels) without owning the hotels." }
        ]
      }
    ]
  },
  {
    id: "legal",
    title: "Legal & Registration",
    emoji: "⚖️",
    color: "#3b82f6",
    description: "Register your business the right way in India.",
    xpReward: 300,
    lessons: [
      {
        id: "l1",
        title: "Business Structures in India — Which One to Choose?",
        content: `**Choosing the wrong structure costs you money and causes headaches later.** Here's the complete breakdown:\n\n**1. Sole Proprietorship (Ekla Vyapar)**\n- Simplest: just you, no registration needed (except GST if applicable)\n- Unlimited personal liability — business debts = your personal debts\n- **Best for:** Freelancers, local shops, consultants starting out\n- **Tax:** Income tax as individual (5%, 20%, 30% slabs)\n- Cost to set up: ₹0\n\n**2. Partnership Firm**\n- 2-20 partners, registered under Partnership Act 1932\n- Partners liable personally for business debts\n- **Best for:** Small family businesses, professional firms (CA, doctor partnerships)\n- Requires: Partnership deed (₹5,000-15,000 with lawyer)\n- Cost: ₹5,000-20,000\n\n**3. LLP (Limited Liability Partnership)**\n- Partners NOT personally liable for business debts\n- Easier compliance than Private Ltd\n- **Best for:** Professional service firms, small tech companies\n- Minimum: 2 partners, no maximum\n- Cost to register: ₹5,000-15,000\n- Annual compliance: Simple\n\n**4. Private Limited Company (Pvt Ltd) ⭐ MOST RECOMMENDED**\n- Separate legal entity (company is different from you)\n- Limited liability — your personal assets protected\n- Can raise investor money (VC funding only works with Pvt Ltd)\n- **Best for:** Startups wanting to scale, raise funding, build a brand\n- Minimum: 2 directors, 2 shareholders\n- Cost to register: ₹7,000-20,000\n- Annual compliance: Moderate (CA required)\n\n**5. OPC (One Person Company)**\n- Private Limited but with just 1 person\n- **Best for:** Solo founders who want Pvt Ltd benefits\n- Cost: ₹7,000-15,000\n\n**6. Public Limited Company**\n- Required to list on stock exchange (IPO)\n- Heavy compliance\n- **Best for:** Companies going to IPO\n\n**Dheeraj's Recommendation:**\n- Starting out solo → OPC or Sole Proprietorship\n- With a co-founder → Private Limited Company\n- Professional service → LLP`,
        keyPoints: ["Pvt Ltd = best for startups wanting funding", "Sole Proprietorship = easiest but full personal liability", "LLP = good middle ground for professionals", "OPC = solo founder with Ltd company benefits"],
        quiz: [
          { q: "Which business structure is mandatory to raise VC/Angel funding in India?", options: ["Sole Proprietorship", "Partnership Firm", "Private Limited Company", "LLP"], correct: 2, explanation: "Investors (VCs, angels) can only invest in Private Limited Companies because they need to buy equity shares." },
          { q: "In a Sole Proprietorship, if the business has a debt of ₹10 lakh, who is liable?", options: ["The business only", "The owner personally", "The government", "Nobody"], correct: 1, explanation: "In sole proprietorship, there's no separation between you and the business. Your personal assets (house, savings) can be seized to pay business debts." }
        ]
      },
      {
        id: "l2",
        title: "GST — Complete Guide for Indian Businesses",
        content: `**GST (Goods and Services Tax)** replaced 17+ indirect taxes in 2017. Every business owner MUST understand it.\n\n**When do you need GST registration?**\n- Annual turnover > ₹40 lakh (goods) or ₹20 lakh (services)\n- Selling outside your state (inter-state supply)\n- E-commerce sellers (any turnover)\n- Mandatory for: restaurants, hospitality, transport\n\n**GST Rates:**\n- **0%:** Basic food items (rice, wheat, milk), healthcare, education\n- **5%:** Packaged food, transport, economy hotels\n- **12%:** Processed food, phones, computers\n- **18%:** Most services, electronics, restaurants with AC\n- **28%:** Luxury goods, tobacco, high-end cars, casinos\n\n**3 Components of GST:**\n- **CGST** (Central GST) — goes to central government\n- **SGST** (State GST) — goes to state government\n- **IGST** (Integrated GST) — for inter-state transactions\n\n**How GST Works (Input Tax Credit):**\nYou buy raw material at ₹100 + 18% GST = ₹118\nYou sell product at ₹200 + 18% GST = ₹236\nGST paid to government = ₹36 - ₹18 = ₹18 only\nYou get CREDIT for GST already paid → This is Input Tax Credit (ITC)\n\n**GST Returns you must file:**\n- **GSTR-1:** Outward sales (monthly/quarterly)\n- **GSTR-3B:** Summary return + tax payment (monthly)\n- **GSTR-9:** Annual return\n\n**Penalty for not filing:** ₹50/day (min ₹200, max 0.5% of turnover)\n\n**Pro Tip:** Use a good GST accountant (₹3,000-8,000/month) — it's worth it.`,
        keyPoints: ["GST mandatory above ₹40L (goods) / ₹20L (services)", "4 main rates: 0%, 5%, 12%, 18%, 28%", "Input Tax Credit saves you money", "File GSTR-1 and GSTR-3B monthly"],
        quiz: [
          { q: "What is 'Input Tax Credit' (ITC) in GST?", options: ["A loan from government", "Credit for GST already paid on purchases, reducing your GST liability", "A discount on products", "A tax exemption for startups"], correct: 1, explanation: "ITC allows you to deduct the GST you paid on purchases from the GST you collect on sales. You only pay the net difference." },
          { q: "GST registration is mandatory for e-commerce sellers at what turnover?", options: ["₹40 lakh", "₹20 lakh", "Any turnover", "₹1 crore"], correct: 2, explanation: "E-commerce sellers must register for GST regardless of turnover — even if they earn ₹1, GST registration is required." }
        ]
      },
      {
        id: "l3",
        title: "Licenses, Permits & Registrations You Need",
        content: `**Most Indian entrepreneurs ignore compliance until they get a notice.** Don't be that person.\n\n**Universal Registrations (Every Business):**\n\n**1. PAN (Permanent Account Number)**\n- Mandatory for business transactions above ₹50,000\n- Apply: incometaxindiaefiling.gov.in\n- Cost: ₹107, Time: 2-3 days\n\n**2. GST Registration**\n- If applicable (see previous lesson)\n- Apply: gst.gov.in\n- Cost: Free, Time: 3-7 working days\n\n**3. MSME / Udyam Registration** ⭐\n- Gives you: Bank loans at lower interest, government tenders, subsidies, protection against delayed payments\n- Apply: udyamregistration.gov.in\n- Cost: FREE\n- Time: 1 day\n- **HIGHLY RECOMMENDED for every small business**\n\n**4. Shops & Establishments Act License**\n- Required if you have a physical office/shop\n- Apply at your local municipal corporation\n- Cost: ₹500-5,000, Time: 1-2 weeks\n\n**Industry-Specific Licenses:**\n\n**Food Business:**\n- FSSAI License (Food Safety) — fssai.gov.in — ₹100-7,500/year\n- Without it: ₹2 lakh penalty + closure\n\n**Manufacturing:**\n- Factory License under Factories Act\n- Pollution Control Board NOC\n- BIS certification (for certain products)\n\n**Import/Export:**\n- IEC (Import Export Code) — dgft.gov.in — ₹500, instant\n\n**Pharma:**\n- Drug License — State Drug Controller\n\n**Education/Coaching:**\n- Society registration or Trust registration\n\n**Finance/Lending:**\n- NBFC license from RBI (very complex, ₹2 crore minimum)\n\n**Trademark Registration** ⭐\n- Protect your brand name legally\n- Apply: ipindia.gov.in\n- Cost: ₹4,500-9,000, Time: 1-2 years (but protection from filing date)\n- WITHOUT IT: Anyone can copy your brand name legally`,
        keyPoints: ["Udyam registration = FREE and gives massive benefits", "FSSAI mandatory for any food business", "Trademark your brand from day 1", "IEC = ₹500 for import/export clearance"],
        quiz: [
          { q: "Udyam registration (MSME) costs how much?", options: ["₹5,000", "₹2,000", "₹500", "FREE"], correct: 3, explanation: "Udyam registration is completely FREE and gives you access to subsidized loans, government tenders, and legal protection against delayed payments." },
          { q: "What happens if you run a food business without FSSAI license?", options: ["Nothing, it's optional", "Small fine of ₹500", "Penalty up to ₹2 lakh and business closure", "Only a warning"], correct: 2, explanation: "Operating a food business without FSSAI license can result in fines up to ₹2 lakh and forced business closure." }
        ]
      },
      {
        id: "l4",
        title: "Taxes Every Business Owner Must Know",
        content: `**Taxes will be your biggest recurring expense. Understand them or overpay.**\n\n**Income Tax for Businesses:**\n\n**Sole Proprietor / Individual:**\nPays income tax as individual:\n- 0-₹3 lakh: No tax (new regime)\n- ₹3-7 lakh: 5%\n- ₹7-10 lakh: 10%\n- ₹10-12 lakh: 15%\n- ₹12-15 lakh: 20%\n- Above ₹15 lakh: 30%\n\n**Company Tax Rates:**\n- New domestic companies: 22%\n- Manufacturing companies: 15% (if set up after Oct 2019)\n- Startups (Section 80-IAC approved): Tax exemption for 3 years!\n\n**Presumptive Taxation (Section 44AD) — GAME CHANGER:**\nIf your turnover < ₹2 crore (business) or ₹50 lakh (professional):\nYou can declare 8% of turnover (6% for digital receipts) as profit\nPay tax on ONLY that amount — no need to maintain detailed books!\n*Example: ₹50L turnover → declare ₹4L profit → pay 5% tax = ₹20,000 total*\n\n**TDS (Tax Deducted at Source):**\nIf you pay anyone >₹30,000 for professional services, you must deduct 10% TDS before paying.\nYou file TDS returns quarterly.\n\n**Advance Tax:**\nIf your annual tax liability > ₹10,000, you must pay in installments:\n- June 15: 15% of total tax\n- September 15: 45%\n- December 15: 75%\n- March 15: 100%\n\n**Tax Saving Strategies (Legal):**\n1. Register as company (22% rate vs 30% individual)\n2. Claim ALL business expenses: rent, salary, fuel, phone, travel, software\n3. Depreciation on assets (laptop, machinery, vehicle)\n4. Presumptive taxation if eligible\n5. Section 80-IAC: DPIIT-recognized startup = 3 years tax holiday`,
        keyPoints: ["Startups can get 3-year tax holiday under 80-IAC", "Presumptive taxation saves small businesses huge compliance cost", "Always claim every legitimate business expense", "Advance tax must be paid quarterly"],
        quiz: [
          { q: "Under Section 44AD (Presumptive Taxation), if your business turnover is ₹1 crore, how much is deemed as profit?", options: ["₹30 lakh (30%)", "₹8 lakh (8%)", "₹20 lakh (20%)", "₹15 lakh (15%)"], correct: 1, explanation: "Under Section 44AD, 8% of business turnover (or 6% for digital receipts) is deemed as profit. So ₹1 crore × 8% = ₹8 lakh taxable profit." },
          { q: "DPIIT-recognized startups get a tax holiday for how many years?", options: ["1 year", "2 years", "3 years", "5 years"], correct: 2, explanation: "DPIIT-recognized startups under Section 80-IAC get a 3-year income tax holiday within their first 10 years of incorporation." }
        ]
      }
    ]
  },
  {
    id: "finance",
    title: "Finance & Funding",
    emoji: "💰",
    color: "#8b5cf6",
    description: "Money management, funding & financial intelligence.",
    xpReward: 350,
    lessons: [
      {
        id: "f1",
        title: "Understanding Financial Statements",
        content: `**If you can't read financial statements, you're flying blind.** Every business owner must understand these 3 documents.\n\n**1. P&L Statement (Profit & Loss)**\nAlso called Income Statement. Shows: Are you making money?\n\n**Revenue** (Sales)\n- Less: Cost of Goods Sold (COGS)\n= **Gross Profit**\n- Less: Operating Expenses (rent, salaries, marketing)\n= **EBITDA** (Operating Profit)\n- Less: Depreciation, Interest\n= **Net Profit (PAT)**\n\n**Key Ratios from P&L:**\n- Gross Margin = (Gross Profit / Revenue) × 100\n- Net Margin = (Net Profit / Revenue) × 100\n*A restaurant at 10% net margin is good. SaaS at 20% net margin is great.*\n\n**2. Balance Sheet**\nShows: What you own vs what you owe (on a specific date)\n\n**ASSETS = LIABILITIES + EQUITY** (Always balances)\n- Assets: Cash, inventory, equipment, receivables\n- Liabilities: Loans, unpaid bills, credit\n- Equity: Owner's investment + retained profits\n\n**3. Cash Flow Statement**\nMOST IMPORTANT for running a business.\nShows: Where is cash coming in and going out?\n\n**Warning: Profitable businesses can still die from cash flow problems!**\nExample: You sold ₹50L of goods on credit (60-day payment terms), but your rent, salaries, and suppliers need payment NOW. This is a cash flow crisis.\n\n**3 Types of Cash Flow:**\n1. Operating Cash Flow (from business operations)\n2. Investing Cash Flow (buying/selling assets)\n3. Financing Cash Flow (loans, equity)\n\n**Key Metric: Working Capital**\nWorking Capital = Current Assets - Current Liabilities\nIf negative: You have a cash flow problem NOW.`,
        keyPoints: ["P&L = profitability", "Balance Sheet = financial health snapshot", "Cash Flow = survival", "Profitable companies can still go bankrupt from cash flow issues"],
        quiz: [
          { q: "A company has ₹50L revenue and ₹10L net profit. What is the net margin?", options: ["10%", "20%", "50%", "5%"], correct: 1, explanation: "Net Margin = (Net Profit / Revenue) × 100 = (10/50) × 100 = 20%" },
          { q: "EBITDA stands for?", options: ["Earnings Before Tax, Debt & Accounting", "Earnings Before Interest, Tax, Depreciation & Amortization", "Effective Business Tax Direct Assessment", "Equity Before Interest Tax Distribution"], correct: 1, explanation: "EBITDA = Earnings Before Interest, Tax, Depreciation & Amortization. It shows operational profitability before accounting adjustments." }
        ]
      },
      {
        id: "f2",
        title: "Funding Options in India — From ₹0 to ₹100 Crore",
        content: `**Every funding stage has the right source. Match your stage to the right money.**\n\n**Stage 0: Bootstrapping (₹0-₹10L)**\n- Self-funded: savings, salary moonlighting\n- Family & friends (F&F round)\n- **Pros:** Full control, no dilution\n- **Cons:** Limited capital, personal risk\n- *95% of Indian businesses stay at this stage — and many build great companies!*\n\n**Stage 1: Angel Investment (₹10L-₹2 Cr)**\n- High net-worth individuals who invest personal money\n- Platforms: LetsVenture, AngelList India, Indian Angel Network\n- Typical: ₹25L-₹2Cr for 10-20% equity\n- What angels want: Great founder, large market, traction\n\n**Stage 2: Seed Funding (₹1Cr-₹10Cr)**\n- Small VC funds, seed funds\n- Funds: Blume Ventures, Kalaari Capital, 100X.VC\n- Typical: ₹2-8Cr for 10-20% equity\n- What they want: Product built, early users/revenue\n\n**Stage 3: Series A (₹20Cr-₹100Cr)**\n- Institutional VC funds\n- Funds: Sequoia India, Accel, Matrix Partners\n- What they want: Proven business model, strong growth (3x year-over-year)\n\n**Stage 4: Series B and Beyond (₹100Cr+)**\n- Large VCs, growth equity\n- Unicorn territory begins here\n\n**Government Funding (Often Ignored!):**\n- **Startup India Seed Fund:** ₹20L grant + ₹50L loan for DPIIT startups\n- **MUDRA Loan:** ₹10K-₹10L without collateral\n- **SIDBI:** ₹10L-₹25Cr for MSMEs\n- **Credit Guarantee Fund (CGTMSE):** Collateral-free loans up to ₹2Cr\n- **State government schemes:** TiE, T-Hub, iCreate (Gujarat), KSUM (Kerala)\n\n**Alternative Funding:**\n- Revenue-based financing (Klub, GetVantage): Repay from future revenue\n- Invoice discounting: Get cash against unpaid invoices\n- Crowdfunding: Wishberry, Ketto, Milaap\n- Bank Overdraft against property/FD`,
        keyPoints: ["Bootstrap first, prove concept", "Government schemes are underutilized", "MUDRA loan = ₹10L without collateral", "Angel → Seed → Series A progression"],
        quiz: [
          { q: "What is the MUDRA loan scheme?", options: ["Loan for agriculture only", "Collateral-free micro-enterprise loan up to ₹10 lakh", "Housing loan scheme", "Export finance scheme"], correct: 1, explanation: "MUDRA (Micro Units Development and Refinance Agency) provides loans of ₹10,000 to ₹10 lakh to small businesses without requiring collateral." },
          { q: "At what stage do businesses typically seek Angel Investment?", options: ["After ₹100 crore revenue", "Before the idea is validated", "Early stage with an idea/prototype and small traction", "Only after Series A"], correct: 2, explanation: "Angels invest at the earliest stages — typically when you have an idea or early prototype, before significant revenue." }
        ]
      },
      {
        id: "f3",
        title: "Unit Economics — The Heart of a Profitable Business",
        content: `**Unit economics tells you if your business model actually works at the individual transaction level.**\n\n**The 3 Most Important Numbers:**\n\n**1. CAC (Customer Acquisition Cost)**\nHow much does it cost to get 1 customer?\nCAC = Total Marketing + Sales Spend / Number of New Customers\n\nExample: You spent ₹1,00,000 on ads and got 100 customers\nCAC = ₹1,000 per customer\n\n**2. LTV (Lifetime Value)**\nHow much revenue does 1 customer generate over their entire relationship with you?\nLTV = Average Purchase Value × Purchase Frequency × Customer Lifespan\n\nExample: Customer buys ₹500/month, stays for 12 months\nLTV = ₹500 × 12 = ₹6,000\n\n**3. LTV:CAC Ratio — The Golden Ratio**\nLTV:CAC > 3:1 = Healthy business\nLTV:CAC < 1:1 = Burning money, will die\n\nIn our example: LTV/CAC = ₹6,000/₹1,000 = 6:1 → Excellent!\n\n**Contribution Margin:**\nRevenue - Variable Costs = Contribution Margin\nThis must be POSITIVE for each unit sold.\n\nExample: You sell a product for ₹500\n- Manufacturing cost: ₹150\n- Packaging: ₹30\n- Delivery: ₹50\n- Payment gateway: ₹15\n= Variable costs: ₹245\n= Contribution Margin: ₹255 (51%)\n\nThis ₹255 goes towards fixed costs (rent, salaries) and profit.\n\n**Break-Even Point:**\nWhen total Contribution Margin = Fixed Costs\n\nFixed costs = ₹2,55,000/month\nContribution margin per unit = ₹255\nBreak-even = 1,000 units/month\n\n**Payback Period:**\nHow long to recover CAC?\nPayback = CAC / Monthly Contribution Margin per Customer\n= ₹1,000 / ₹255 = ~4 months\nRule: Payback period should be < 12 months for healthy business`,
        keyPoints: ["LTV:CAC > 3:1 = healthy", "Contribution margin must be positive", "Know your break-even point", "Payback period < 12 months = good"],
        quiz: [
          { q: "You spent ₹2 lakh on marketing and acquired 50 customers. What is your CAC?", options: ["₹2,000", "₹4,000", "₹1,000", "₹5,000"], correct: 1, explanation: "CAC = Total Spend / Customers = ₹2,00,000 / 50 = ₹4,000 per customer." },
          { q: "A healthy LTV:CAC ratio should be at least?", options: ["1:1", "2:1", "3:1", "10:1"], correct: 2, explanation: "LTV:CAC of 3:1 or higher means for every ₹1 spent acquiring a customer, you earn ₹3 back. Below 3:1 means the business model may not be sustainable." }
        ]
      }
    ]
  },
  {
    id: "marketing",
    title: "Marketing & Sales",
    emoji: "📣",
    color: "#ec4899",
    description: "Get customers. Grow revenue. Build a brand.",
    xpReward: 300,
    lessons: [
      {
        id: "mk1",
        title: "Marketing in India — Bharat vs India",
        content: `**India is not one market. It's 28 states with different languages, cultures, buying behaviors.**\n\n**The Two Indias:**\n\n**"India" (Urban, English-speaking, ~200M people)**\n- Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Pune\n- Uses: Instagram, Twitter, English YouTube, Swiggy, Myntra\n- Influenced by: International trends, aspirational lifestyle\n- Pays for: Convenience, brand, experience\n- Marketing channels: Instagram ads, Google, influencers, podcasts\n\n**"Bharat" (Rural + Tier 2/3, ~900M people)**\n- UP, Bihar, Rajasthan, MP, villages, small towns\n- Uses: WhatsApp, YouTube in Hindi/regional, ShareChat, Moj\n- Influenced by: Family, community, cricket, Bollywood\n- Pays for: Value, trust, familiarity\n- Marketing channels: WhatsApp marketing, regional YouTube, FM radio, hoardings\n\n**The Bharat opportunity is 4.5x larger by population and mostly untapped.**\n\n**Digital Marketing Channels in India (2024):**\n\n**1. WhatsApp Marketing** ⭐\n- 500M+ Indian users\n- 98% open rate (vs 20% for email)\n- WhatsApp Business + Broadcast lists\n- Cost: Nearly free\n\n**2. Instagram & Facebook Ads**\n- Best for urban audiences\n- Can start with ₹200/day\n- Powerful targeting: age, location, interest, behavior\n\n**3. Google Ads (Search + YouTube)**\n- Capture demand that already exists\n- Search ads: People actively searching for your solution\n\n**4. Influencer Marketing**\n- Micro-influencers (10K-100K followers): ₹5,000-50,000 per post\n- More authentic than celebrities\n- Nano-influencers (1K-10K) often have 3x engagement rate\n\n**5. Content Marketing / SEO**\n- Blog, YouTube, podcast\n- Takes 6-12 months to show results\n- BUT free traffic forever after\n\n**6. Referral Programs**\n- Paytm, PhonePe, Swiggy all grew massively through referrals\n- India responds extremely well to "refer and earn" incentives`,
        keyPoints: ["Bharat = 900M untapped market", "WhatsApp has 98% open rate", "Match channel to your target customer", "Micro-influencers > celebrities for ROI"],
        quiz: [
          { q: "WhatsApp marketing in India has an open rate of approximately?", options: ["20%", "50%", "98%", "75%"], correct: 2, explanation: "WhatsApp messages have ~98% open rate in India, making it the most effective direct marketing channel." },
          { q: "Which audience does Instagram advertising primarily reach in India?", options: ["Rural Bharat", "Urban, English-speaking India", "Senior citizens", "Government employees"], correct: 1, explanation: "Instagram's user base in India is primarily urban, younger, and English/Hindi speaking — 'India' rather than 'Bharat'." }
        ]
      },
      {
        id: "mk2",
        title: "Sales — The Life Blood of Business",
        content: `**Marketing gets attention. Sales converts attention into money.** Many Indian entrepreneurs are afraid of selling. That's a deadly mistake.\n\n**The Sales Process:**\n\n**1. Prospecting**\nFind potential customers\n- For B2B: LinkedIn, trade directories, cold email, referrals\n- For B2C: Ads, content, referrals, walk-ins\n\n**2. Qualification (BANT Framework)**\n- **B**udget: Can they afford it?\n- **A**uthority: Are they the decision-maker?\n- **N**eed: Do they actually need it?\n- **T**imeline: When will they buy?\nDon't waste time on unqualified leads.\n\n**3. Presentation / Demo**\n- Focus on BENEFITS, not features\n- Bad: "Our software has 200 features"\n- Good: "This will save your team 10 hours per week"\n- Address their specific pain point\n\n**4. Objection Handling — The 4 Real Objections:**\n- "Too expensive" → Actually: Not convinced of value yet\n- "I need to think about it" → Actually: Not urgent enough\n- "I need to ask my partner/boss" → Actually: Not the right decision-maker\n- "Not now" → Actually: No urgency, create urgency\n\n**5. Closing**\n- Always ask for the sale: "Should we proceed?"\n- Offer limited time discount: "This price is valid until Friday"\n- Social proof: "200 businesses like yours already use this"\n\n**B2B Sales in India:**\n- Relationships > Features\n- Always meet in person if possible\n- Chai pe charcha (tea meeting) closes more deals than email\n- Decision cycles: 2-6 months for enterprise\n- Always follow up — 80% of sales happen after 5+ follow-ups\n\n**The Sales Truth:**\nThe best salesperson in India is not the most aggressive — it's the most **trusted**. Build trust first, sell second.`,
        keyPoints: ["BANT = Budget, Authority, Need, Timeline", "Sell benefits not features", "'Too expensive' means 'not convinced of value'", "80% of sales happen after 5+ follow-ups"],
        quiz: [
          { q: "In the BANT sales qualification framework, what does 'A' stand for?", options: ["Amount", "Authority", "Availability", "Awareness"], correct: 1, explanation: "BANT = Budget, Authority, Need, Timeline. 'Authority' means identifying if your prospect is actually the decision-maker." },
          { q: "When a customer says 'it's too expensive', what do they usually really mean?", options: ["They have no money", "They're not convinced the value justifies the price", "The price is actually too high", "They want to negotiate harder"], correct: 1, explanation: "Price objections are almost always value objections in disguise. The prospect isn't yet convinced the solution is worth the price — your job is to demonstrate more value." }
        ]
      },
      {
        id: "mk3",
        title: "Building a Brand in India",
        content: `**Products are commodities. Brands command premiums.**\nRoyal Enfield and Bajaj Pulsar are both motorcycles. Royal Enfield charges 3x more. Why? Brand.\n\n**What is a Brand?**\nA brand is what people say about you when you're not in the room. It's the emotion and perception associated with your name.\n\n**The Brand-Building Framework:**\n\n**1. Brand Identity (Visual)**\n- Logo, colors, fonts, packaging\n- Consistency across all touchpoints\n- Tools: Canva (free), Figma, hire a designer on Behance India\n- Cost: ₹5,000-₹50,000 for a good logo\n\n**2. Brand Voice & Personality**\n- How do you speak to customers?\n- Zomato: Funny, irreverent, millennial\n- Amul: Witty, current affairs, Indian values\n- Tata: Trust, reliability, national pride\n- Define 3 adjectives that describe your brand personality\n\n**3. Brand Story**\n- Why did you start?\n- What problem do you solve?\n- What do you stand for?\n- Indian consumers connect deeply with founder stories (Ratan Tata's Nano story, Kunal Shah's CRED story)\n\n**4. Brand Trust Signals**\n- Customer testimonials (video > text)\n- Media coverage ("As seen in ET, Mint")\n- Certifications (ISO, FSSAI, BIS)\n- Number of customers/cities served\n\n**5. Category Ownership**\nBe the first name that comes to mind in your category:\n- Paan masala → Rajnigandha\n- Instant noodles → Maggi\n- Photocopier → Xerox\nCan you own a word in your customer's mind?\n\n**Brand Building Channels in India:**\n- **PR:** Economic Times, Mint, YourStory, Inc42 features build massive credibility\n- **Podcasts:** Nikhil Kamath, Ranveer Allahbadia listeners are premium buyers\n- **YouTube:** Long-form content builds deepest brand trust\n- **LinkedIn:** B2B brand building, thought leadership`,
        keyPoints: ["Brand = perception + emotion", "Define your brand personality in 3 words", "Category ownership = top of mind recall", "PR in ET/Mint = instant credibility"],
        quiz: [
          { q: "What does 'category ownership' mean in branding?", options: ["Owning a trademark category", "Being the first brand recalled when someone thinks of your product category", "Owning your competition", "Having the most products in a category"], correct: 1, explanation: "Category ownership means your brand = the category. Like Maggi = noodles, Xerox = photocopying, Dettol = antiseptic. You're the default choice." },
          { q: "Which of these is the STRONGEST brand trust signal?", options: ["Having a nice logo", "Video testimonials from real customers", "Expensive packaging", "Large office space"], correct: 1, explanation: "Video testimonials from real customers are the strongest trust signal because they're authentic, specific, and hard to fake." }
        ]
      }
    ]
  },
  {
    id: "operations",
    title: "Operations & Systems",
    emoji: "⚙️",
    color: "#06b6d4",
    description: "Build systems that work without you.",
    xpReward: 280,
    lessons: [
      {
        id: "o1",
        title: "Hiring in India — Your Most Important Decisions",
        content: `**Your team will make or break your business.** In India, hiring is both an art and a science.\n\n**When to Hire:**\nHire only when:\n1. You've validated the role is needed (3+ months of work)\n2. The hire will generate more revenue than their cost\n3. You're turning down work because of capacity\n\n**The Hiring Funnel in India:**\n\n**For Tier 1 Roles (Tech, Leadership):**\n- LinkedIn Jobs (₹5,000-15,000/job posting)\n- Naukri.com (India's largest job portal)\n- Referrals (best quality — offer ₹10,000-25,000 referral bonus)\n- College campus placements (IIT, NITs, top MBA colleges)\n\n**For Tier 2 Roles (Operations, Sales, Warehouse):**\n- Apna.co (blue-collar, blue-grey collar)\n- WorkIndia\n- Local newspaper ads\n- Employee referrals\n- Labour contractors for daily wage workers\n\n**Salary Benchmarks (2024, Tier 1 cities):**\n- Fresher engineer: ₹3-8 LPA\n- 2-3 years experience: ₹8-15 LPA\n- Sales executive: ₹3-5 LPA + incentives\n- Operations manager (5yr exp): ₹8-18 LPA\n- Marketing manager (3yr exp): ₹6-14 LPA\n\n**Compliance when hiring:**\n- PF (Provident Fund): 12% of basic salary — mandatory if >20 employees\n- ESIC (Employee State Insurance): If salary <₹21,000/month\n- Professional Tax: State-specific\n- Employment contract: Always sign one!\n\n**Hiring Mistakes to Avoid:**\n- Hiring friends/family because you trust them (most common Indian mistake)\n- Not doing background verification\n- Overpaying for brand-name degrees\n- Not defining the role clearly before hiring\n- Hiring too fast, firing too slow`,
        keyPoints: ["Hire for roles, not for people", "Referrals = best quality hires", "PF mandatory above 20 employees", "Background verification is non-negotiable"],
        quiz: [
          { q: "Provident Fund (PF) contribution from employer is what percentage of basic salary?", options: ["8%", "10%", "12%", "15%"], correct: 2, explanation: "Employer contributes 12% of employee's basic salary to PF. Employee also contributes 12%. Together = 24% of basic salary goes to retirement fund." },
          { q: "Which platform is best for hiring blue-collar workers in India?", options: ["LinkedIn", "Naukri.com", "Apna.co", "Glassdoor"], correct: 2, explanation: "Apna.co is India's leading platform for blue-collar and grey-collar hiring, with millions of workers in delivery, sales, hospitality, and field operations." }
        ]
      },
      {
        id: "o2",
        title: "Building Systems & Processes",
        content: `**A business that depends entirely on you is not a business — it's a job.**\nYour goal: Build a business that runs WITHOUT you.\n\n**The Systems Framework (E-Myth Approach):**\n\n**Step 1: Document Everything**\n- Write down how EVERY task in your business is done\n- Create SOPs (Standard Operating Procedures)\n- If it's not written down, it doesn't exist as a system\n\nExample SOP for handling a customer complaint:\n1. Acknowledge within 2 hours\n2. Apologize genuinely\n3. Ask: "What would make this right?"\n4. Resolve within 24 hours\n5. Follow up after resolution\n6. Log complaint in CRM\n\n**Step 2: Technology Stack for Indian SMEs**\n\n**Accounting:** Tally, Zoho Books, QuickBooks\n**CRM (Customer Management):** Zoho CRM (free tier), Freshsales, even a Google Sheet\n**HR:** greytHR, Keka (Indian, affordable)\n**Inventory:** Vyapar App, Marg ERP\n**Communication:** Slack or WhatsApp Business\n**Project Management:** Trello, Notion (free), Asana\n**Payments:** Razorpay, PayU, Cashfree\n**E-commerce:** Shopify, WooCommerce, or Meesho/Flipkart seller\n\n**Step 3: The 80/20 Rule in Operations**\n80% of your problems come from 20% of your processes.\nIdentify your top 3 bottlenecks and fix THOSE first.\n\n**Step 4: KPIs (Key Performance Indicators)**\nMeasure what matters:\n- Revenue per employee\n- Customer satisfaction score (NPS)\n- Order fulfillment time\n- Return rate (for products)\n- Response time to inquiries\n\n**The Delegation Matrix:**\n- Urgent + Important: You do it\n- Important + Not Urgent: Schedule it\n- Urgent + Not Important: Delegate it\n- Neither: Eliminate it`,
        keyPoints: ["Document every process as SOP", "Use Indian tools: Tally, Zoho, Vyapar", "Measure KPIs weekly", "Delegate everything non-essential"],
        quiz: [
          { q: "What does SOP stand for?", options: ["Sales Operations Plan", "Standard Operating Procedure", "System Optimization Protocol", "Staff Outline Procedure"], correct: 1, explanation: "SOP = Standard Operating Procedure. A step-by-step document describing how a specific task should be done, enabling anyone to do it the same way." },
          { q: "Which accounting software is most commonly used by Indian SMEs?", options: ["QuickBooks", "Sage", "Tally", "SAP"], correct: 2, explanation: "Tally is the most widely used accounting software in India, used by millions of businesses and known by almost every Indian accountant." }
        ]
      }
    ]
  },
  {
    id: "growth",
    title: "Growth & Scaling",
    emoji: "🚀",
    color: "#ef4444",
    description: "Scale from ₹0 to ₹1 crore and beyond.",
    xpReward: 400,
    lessons: [
      {
        id: "g1",
        title: "Growth Stages — From Idea to ₹100 Crore",
        content: `**Every business goes through predictable stages. Know which stage you're in.**\n\n**Stage 1: Validation (₹0 - ₹10L)**\n- Goal: Prove someone will pay for this\n- Focus: Talking to customers, iterating fast\n- Team: Solo or 2 founders\n- Death cause: Building without validating\n- Metric: First paying customer\n\n**Stage 2: Early Traction (₹10L - ₹1Cr)**\n- Goal: Find repeatable way to get customers\n- Focus: Product-market fit, customer retention\n- Team: 3-10 people\n- Death cause: Premature scaling before PMF\n- Metric: Monthly recurring revenue, retention\n\n**Stage 3: Scale (₹1Cr - ₹10Cr)**\n- Goal: Scale what's working\n- Focus: Operations, hiring, systems\n- Team: 10-50 people\n- Death cause: Founder bottleneck, cash flow, wrong hires\n- Metric: Revenue growth, NPS, unit economics\n\n**Stage 4: Growth (₹10Cr - ₹100Cr)**\n- Goal: Expand markets, products, geographies\n- Focus: Brand, enterprise sales, fundraising\n- Team: 50-500 people\n- Death cause: Culture dilution, over-expansion\n- Metric: Market share, EBITDA\n\n**Stage 5: Dominance (₹100Cr+)**\n- Goal: Market leadership, IPO, or exit\n- Focus: Governance, compliance, strategic acquisitions\n- Team: 500+ people\n- Metric: Revenue, profitability, valuation\n\n**The Indian Growth Stack:**\n1. Start in one city — be the best there\n2. Expand to 3-5 cities once proven\n3. Pan-India expansion with franchise/partnerships\n4. Southeast Asia expansion (huge opportunity for Indian companies)\n\n**Product-Market Fit (PMF) Signs:**\n- Customers referring others without being asked\n- People upset when you talk about shutting down\n- NPS score > 50\n- Retention: >40% of customers return month after month`,
        keyPoints: ["Don't scale before product-market fit", "Start in one city, dominate, then expand", "PMF = people upset if you shut down", "Each stage has different KPIs and death causes"],
        quiz: [
          { q: "What is the strongest sign of Product-Market Fit?", options: ["Getting media coverage", "Profitable from day 1", "Customers referring others without being asked", "Having 1000 social media followers"], correct: 2, explanation: "Organic referrals — customers telling others without any incentive — is the strongest signal of PMF. It means your product is so good people can't help but share it." },
          { q: "At the ₹10L-₹1Cr stage, what is the #1 cause of startup death?", options: ["Running out of money", "Too much competition", "Premature scaling before product-market fit", "Bad marketing"], correct: 2, explanation: "Scaling sales, marketing, and hiring before you've found PMF is the #1 killer of early-stage startups. You waste capital amplifying something that doesn't work." }
        ]
      },
      {
        id: "g2",
        title: "E-Commerce & D2C in India",
        content: `**India's e-commerce market will reach $350 billion by 2030.** The opportunity is massive and early.\n\n**The 3 E-Commerce Models in India:**\n\n**1. Marketplace Selling (Flipkart, Amazon India)**\n- Sell on existing marketplaces\n- Pros: Immediate traffic, trust, logistics\n- Cons: High fees (15-30%), price wars, no customer data\n- Best for: Established products, commodities\n\n**2. D2C (Direct-to-Consumer)** ⭐\n- Sell through your own website\n- Platforms: Shopify, WooCommerce\n- Pros: Full margin, customer data, brand control\n- Cons: Must generate your own traffic\n- Examples: Mamaearth, boAt, Wakefit, Licious\n\n**3. Social Commerce**\n- Sell through Instagram, Facebook, WhatsApp\n- Meesho (India's biggest social commerce platform)\n- Pros: Low barrier, existing audience\n- Cons: Platform dependence\n\n**D2C Success Formula:**\n\n**Step 1: Start with one hero product**\nDon't launch 50 products. Launch 1 product and make it the best.\n\n**Step 2: Nail the economics**\n- Product cost: Max 25-30% of selling price\n- Shipping: Negotiate with Shiprocket, Delhivery, BlueDart\n- Return rate: Keep below 10%\n\n**Step 3: Customer Acquisition**\n- Instagram/FB ads (start ₹500/day)\n- Influencer gifting (micro-influencers first)\n- WhatsApp community building\n\n**Step 4: Retention (The Money is in Repeat Buyers)**\n- Email + WhatsApp follow-up after purchase\n- Loyalty program (10% off next order)\n- Subscription model if product is consumable\n\n**Logistics Partners in India:**\n- Shiprocket: Aggregates multiple couriers\n- Delhivery: Best for bulk\n- Dunzo/Swiggy Genie: Same-day hyperlocal\n- India Post: Cheapest for remote areas`,
        keyPoints: ["D2C gives full margin + customer data", "Start with one hero product", "Retention > acquisition in long run", "Shiprocket for logistics aggregation"],
        quiz: [
          { q: "What percentage of selling price should product cost ideally be in D2C?", options: ["50-60%", "40-50%", "25-30%", "10-15%"], correct: 2, explanation: "In D2C e-commerce, product cost should be 25-30% of selling price to leave room for shipping (15%), marketing (25%), and profit (30%)." },
          { q: "Which platform is India's biggest social commerce platform?", options: ["Instagram Shopping", "Meesho", "Facebook Marketplace", "Snapchat"], correct: 1, explanation: "Meesho is India's largest social commerce platform with 150M+ users, enabling resellers (especially housewives) to sell products via WhatsApp and social media." }
        ]
      }
    ]
  },
  {
    id: "leadership",
    title: "Leadership & Culture",
    emoji: "👑",
    color: "#f97316",
    description: "Lead teams, build culture, become a CEO.",
    xpReward: 320,
    lessons: [
      {
        id: "ld1",
        title: "Leading in India — The CEO Mindset",
        content: `**Leadership in India is different from Western leadership.** Understanding the cultural context is a superpower.\n\n**Indian Business Culture Realities:**\n\n**1. Hierarchy is real — use it wisely**\nIndian employees often wait for direction rather than taking initiative. This isn't laziness — it's cultural conditioning.\nSolution: Create psychological safety. Reward initiative explicitly. Don't punish honest mistakes.\n\n**2. Relationships before transactions**\nIn India, people work for PEOPLE, not companies. Your team's loyalty is to YOU first.\nSolution: Know your team personally. Attend their weddings. Ask about family.\n\n**3. Festive season engagement**\nDiwali bonus, Holi celebration, company cricket match — these are not optional. They're the cultural glue.\n\n**4. Communication styles**\nIndian employees rarely say "No" directly — they say "I will try" or "Possible hai."\nSolution: Ask "What will it take?" not "Can you do this?"\n\n**The 5 Leadership Levels:**\n\n**Level 1: Positional** — You lead because of your title\n**Level 2: Permission** — People follow because they want to\n**Level 3: Production** — People follow because of results\n**Level 4: People Development** — You produce more leaders\n**Level 5: Pinnacle** — Your leadership creates legacy\n\nMost founders get stuck at Level 1 or 2. The goal: reach Level 4.\n\n**Building Culture:**\nCulture = What you tolerate + What you celebrate\n- If you tolerate mediocrity, it becomes your culture\n- If you celebrate hustle and integrity, that becomes culture\n- Your first 10 employees SET your culture forever\n\n**Narayana Murthy's Lesson:** Infosys culture was set in 1981 by 7 founders. That culture — values-first, respect for employees — defined a ₹6 lakh crore company.`,
        keyPoints: ["Indian employees work for people not companies", "Culture = what you tolerate + celebrate", "First 10 hires set culture forever", "Relationships before transactions in India"],
        quiz: [
          { q: "In Indian business culture, when an employee says 'I will try', what do they usually mean?", options: ["They are fully committed", "They are likely saying no indirectly", "They are excited about the task", "They need more training"], correct: 1, explanation: "In Indian culture, direct refusal is considered impolite. 'I will try' or 'possible hai' often means 'I'm not sure' or 'this is difficult' — you need to read between the lines and create space for honest dialogue." },
          { q: "Culture in a company is BEST defined as?", options: ["The values written on the office wall", "What you tolerate + what you celebrate", "The HR policy document", "The number of team outings per year"], correct: 1, explanation: "Culture is defined by actions, not words. What behaviors you allow and what behaviors you reward determines the actual culture — not mission statements." }
        ]
      }
    ]
  },
  {
    id: "exit",
    title: "Exit & Wealth",
    emoji: "💎",
    color: "#a855f7",
    description: "IPO, acquisition, and building lasting wealth.",
    xpReward: 500,
    lessons: [
      {
        id: "e1",
        title: "Exit Strategies — From Startup to Wealth",
        content: `**Building a business is great. Monetizing it is the goal.**\nThere are 5 ways to convert your business into personal wealth:\n\n**1. IPO (Initial Public Offering)**\nList on BSE/NSE. Sell shares to public.\n- Requirements: 3 years profitable, ₹3Cr minimum net worth, SEBI compliance\n- Lead time: 2-3 years of preparation\n- NSE SME IPO: Easier for smaller companies (₹10-100Cr)\n- Main board IPO: For large companies (₹500Cr+)\n- Benefit: Creates massive liquidity and brand credibility\n*Examples: Zomato, Nykaa, Paytm, Delhivery all went public*\n\n**2. Strategic Acquisition**\nSell your company to a larger company\n- Horizontal acquisition: Competitor buys you\n- Vertical acquisition: Your customer or supplier buys you\n- Valuations: 2-10x revenue for profitable businesses; 5-15x for high-growth\n*Example: Walmart bought Flipkart for $16 billion*\n\n**3. Private Equity Buyout**\nPE firms buy majority stake\n- For businesses ₹50-500Cr revenue\n- You typically stay on for 3-5 years\n- They improve efficiency, then sell or IPO\n\n**4. Management Buyout**\nYour management team buys you out\n- Common in family businesses passing to professional management\n\n**5. Financial Buyer / Secondary Sale**\nSell to another investor (not strategic)\n\n**How Businesses are Valued:**\n\n**For Startups (Pre-profit):**\n- Revenue multiple: 5-20x ARR for SaaS\n- GMV multiple for marketplaces\n\n**For SMEs (Profitable):**\n- EBITDA multiple: Usually 5-12x EBITDA\n- Example: ₹2Cr EBITDA × 8x = ₹16Cr valuation\n\n**Improving Valuation:**\n1. Predictable recurring revenue (SaaS, subscriptions > one-time)\n2. Low customer concentration (no single customer >20%)\n3. Strong management team (not founder-dependent)\n4. Clean books and compliance history\n5. Growing market (rising tide lifts all boats)`,
        keyPoints: ["SME IPO accessible for smaller companies", "EBITDA multiple = 5-12x for SME exits", "Reduce founder dependence to maximize valuation", "Recurring revenue commands higher multiples"],
        quiz: [
          { q: "A business has ₹3 crore EBITDA and industry multiple is 8x. What is the valuation?", options: ["₹8 crore", "₹16 crore", "₹24 crore", "₹3 crore"], correct: 2, explanation: "Valuation = EBITDA × Multiple = ₹3Cr × 8 = ₹24 crore." },
          { q: "What was the landmark acquisition that proved Indian e-commerce could attract global money?", options: ["Amazon buying Cloudtail", "Walmart buying Flipkart for $16 billion", "Reliance buying JioMart", "Tata buying BigBasket"], correct: 1, explanation: "Walmart's $16 billion acquisition of Flipkart in 2018 was a landmark moment — the largest e-commerce acquisition in history at the time, proving Indian startups could achieve global scale." }
        ]
      }
    ]
  }
];

export const BUSINESS_SIMULATION = {
  title: "Build Your Empire",
  description: "Make real business decisions and see the consequences",
  scenarios: [
    {
      id: "s1",
      stage: "idea",
      title: "You Have an Idea",
      description: "You want to start a food delivery service in your city of 5 lakh population (Tier 2 city). You have ₹2 lakh savings.",
      situation: "Your friend suggests you build an app first (cost: ₹1.5 lakh). Your uncle says start with phone orders and WhatsApp. A mentor says validate first with 10 customers manually.",
      choices: [
        { id: "A", text: "Build the app first — look professional from day 1", impact: { money: -150000, customers: 0, time: -90, reputation: +5, lesson: "You spent ₹1.5L on an app. But you discover after 3 months that restaurants in your city already use Swiggy. No customers. Lesson: Validate BEFORE building!" } },
        { id: "B", text: "Start with WhatsApp ordering and do deliveries yourself", impact: { money: -5000, customers: 15, time: -30, reputation: +10, lesson: "Smart! You started with ₹5,000 (phone + petrol). Got 15 regular customers in 30 days. Now you know the model works. Time to think about scaling." } },
        { id: "C", text: "Manually deliver for 10 customers first (free) to learn, then charge", impact: { money: 0, customers: 10, time: -14, reputation: +15, lesson: "Excellent! You delivered free for 2 weeks. Learned what customers actually want. Discovered restaurants want instant orders, not scheduled. Pivoted your model. Now charging ₹30 delivery fee. 10 paying customers." } }
      ]
    },
    {
      id: "s2",
      stage: "funding",
      title: "Funding Decision",
      description: "Your business is doing ₹2 lakh/month revenue. An angel investor offers ₹25 lakh for 30% equity. A bank offers a ₹20 lakh loan at 14% interest.",
      situation: "You need capital to hire 2 delivery boys and a part-time coordinator. You currently do everything yourself.",
      choices: [
        { id: "A", text: "Take the angel investment (₹25L for 30% equity)", impact: { money: +2500000, customers: 0, time: 0, reputation: +20, lesson: "You took angel money. Good network gained. BUT you gave 30% equity early. Later when you raise Series A, your remaining 70% gets diluted further. Founder ownership becomes 45%. Plan equity carefully!" } },
        { id: "B", text: "Take the bank loan (₹20L at 14% interest)", impact: { money: +2000000, customers: 0, time: 0, reputation: +5, lesson: "Wise! Loan at 14% means ₹2.8L annual interest. But you keep 100% equity. EMI = ₹46,000/month. You need to ensure revenue covers EMI. No dilution. Good for profitable businesses." } },
        { id: "C", text: "Bootstrap — don't take any money, grow from profits", impact: { money: 0, customers: -5, time: -60, reputation: 0, lesson: "Bold! You grew 3x slower but own 100% of the business. After 2 years your business is worth ₹1Cr and you own ALL of it. Sometimes slow is fast." } }
      ]
    },
    {
      id: "s3",
      stage: "hiring",
      title: "First Hire",
      description: "You need to hire your first employee. You have 3 candidates: your college friend (loyal), an experienced professional (₹15K/month salary), or a fresher from a local college (₹8K/month).",
      situation: "Your business revenue: ₹3 lakh/month. You need someone to manage operations so you can focus on growth.",
      choices: [
        { id: "A", text: "Hire your college friend — trust matters most", impact: { money: -120000, customers: +5, time: +30, reputation: -10, lesson: "Mixing friendship and business is risky. Your friend underperforms but you can't fire them — it'll ruin the friendship. Operations suffer. 6 months later you have to 'gently restructure' and it's messy. Lesson: Hire for skills, not loyalty." } },
        { id: "B", text: "Hire the experienced professional at ₹15K/month", impact: { money: -180000, customers: +20, time: +60, reputation: +15, lesson: "Excellent investment! The professional brought systems and processes you didn't know you needed. Operations improved 3x. Revenue grew 40% in 3 months. The ₹15K/month hire generated ₹60K extra revenue. Best ROI." } },
        { id: "C", text: "Hire the fresher at ₹8K/month — cheaper and hungry", impact: { money: -96000, customers: +8, time: +20, reputation: +5, lesson: "Worked out okay. Fresher had steep learning curve — 3 months before fully productive. Lower cost but slower ramp. Good for non-critical roles. For critical operations, experience pays for itself." } }
      ]
    },
    {
      id: "s4",
      stage: "crisis",
      title: "Business Crisis",
      description: "Zomato launches in your city with deep discounts (30% off, free delivery). Your orders drop 40% in 2 weeks. You're burning cash.",
      situation: "You have ₹3 lakh cash left. 2 months of runway. 3 employees depending on you.",
      choices: [
        { id: "A", text: "Match Zomato's discounts — compete on price", impact: { money: -200000, customers: +10, time: -60, reputation: -5, lesson: "Huge mistake. Competing with Zomato on price is fighting a ₹60,000 crore company with ₹3 lakh. You burned through cash in 6 weeks. Game over. Never compete with giants on their terms." } },
        { id: "B", text: "Pivot to B2B — corporate lunch delivery to offices", impact: { money: +50000, customers: +20, time: +90, reputation: +20, lesson: "Brilliant pivot! Zomato doesn't do corporate lunch contracts. You signed 5 offices, each ordering 30-50 meals/day. Revenue MORE stable than retail orders. Lower marketing cost. This is how small businesses survive vs giants — find the niches giants ignore." } },
        { id: "C", text: "Differentiate — offer specialized diets (diabetes-friendly, Jain, keto)", impact: { money: +30000, customers: +15, time: +60, reputation: +25, lesson: "Smart differentiation! Zomato can't offer personalized diet meals at scale. You created a premium niche. Customers pay ₹50 more per meal. 15 loyal subscribers. Small but profitable. Differentiation saves businesses." } }
      ]
    }
  ]
};

export const GLOSSARY = [
  { term: "EBITDA", definition: "Earnings Before Interest, Tax, Depreciation & Amortization. Shows operational profitability.", category: "Finance" },
  { term: "CAC", definition: "Customer Acquisition Cost. Total marketing spend divided by new customers acquired.", category: "Marketing" },
  { term: "LTV", definition: "Lifetime Value. Total revenue from one customer over their entire relationship with you.", category: "Marketing" },
  { term: "PMF", definition: "Product-Market Fit. When your product solves a real problem and customers love it enough to refer others.", category: "Strategy" },
  { term: "GMV", definition: "Gross Merchandise Value. Total value of goods sold through a marketplace platform.", category: "Finance" },
  { term: "ARR", definition: "Annual Recurring Revenue. Predictable yearly revenue from subscriptions.", category: "Finance" },
  { term: "MRR", definition: "Monthly Recurring Revenue. Predictable monthly revenue from subscriptions.", category: "Finance" },
  { term: "Burn Rate", definition: "How fast a company spends its cash reserves per month.", category: "Finance" },
  { term: "Runway", definition: "How many months your company can survive on existing cash at current burn rate.", category: "Finance" },
  { term: "Pivot", definition: "Fundamentally changing your business model based on new learnings.", category: "Strategy" },
  { term: "DPIIT", definition: "Department for Promotion of Industry and Internal Trade. Recognizes startups for benefits.", category: "Legal" },
  { term: "MSME", definition: "Micro, Small & Medium Enterprise. Government category providing loans, subsidies, protections.", category: "Legal" },
  { term: "NBFC", definition: "Non-Banking Financial Company. Financial institution that provides banking services without a bank license.", category: "Finance" },
  { term: "GST", definition: "Goods and Services Tax. India's unified indirect tax replacing 17+ taxes since 2017.", category: "Legal" },
  { term: "ITC", definition: "Input Tax Credit. GST paid on purchases that can be offset against GST collected on sales.", category: "Legal" },
  { term: "Bootstrapping", definition: "Building a company using only personal savings and revenue, without external funding.", category: "Strategy" },
  { term: "Due Diligence", definition: "Investigation of a company's financials, legal, and operations before investment or acquisition.", category: "Finance" },
  { term: "Equity", definition: "Ownership stake in a company, expressed as a percentage.", category: "Finance" },
  { term: "Dilution", definition: "Reduction in founder ownership percentage when new shares are issued (e.g., to investors).", category: "Finance" },
  { term: "Valuation", definition: "Estimated total worth of a company at a specific point in time.", category: "Finance" },
  { term: "Unicorn", definition: "A private startup company valued at over $1 billion (₹8,000+ crore).", category: "Strategy" },
  { term: "Angel Investor", definition: "High net-worth individual who invests personal money in early-stage startups.", category: "Finance" },
  { term: "VC", definition: "Venture Capital. Fund that invests in high-growth startups in exchange for equity.", category: "Finance" },
  { term: "Term Sheet", definition: "Non-binding document outlining investment terms before a formal deal.", category: "Finance" },
  { term: "Vesting", definition: "Schedule by which founders/employees earn their equity over time (usually 4 years).", category: "Finance" },
  { term: "NPS", definition: "Net Promoter Score. Customer satisfaction metric: 'How likely are you to recommend us?'", category: "Marketing" },
  { term: "D2C", definition: "Direct-to-Consumer. Selling directly to end customers without intermediaries.", category: "Strategy" },
  { term: "SaaS", definition: "Software as a Service. Subscription-based software delivered over the internet.", category: "Strategy" },
  { term: "B2B", definition: "Business-to-Business. Selling products/services to other businesses.", category: "Strategy" },
  { term: "B2C", definition: "Business-to-Consumer. Selling directly to individual end consumers.", category: "Strategy" },
];
