export const GROUPS = {
  short: {
    name: 'Short-term', tag: 'Liquidity first',
    objective: 'Park money you will need soon while aiming to stay relatively stable.',
    approach: 'Mostly debt-oriented. Emphasis on liquidity and lower volatility, with no equity focus.',
    funds: ['Liquid funds', 'Ultra-short / low-duration funds', 'Money market funds'],
    risk: 'Lower risk than equity, but not risk-free. Debt funds carry interest-rate and credit risk, and values can fluctuate.',
    liquidity: 'Redemptions usually settle within a short period, but exit loads may apply on very early exits. Check each scheme document.',
  },
  medium: {
    name: 'Medium-term', tag: 'Defined goals',
    objective: 'Work towards goals with a date in mind, such as education, a home down payment or a major purchase.',
    approach: 'A blend of debt and equity-oriented funds that changes with the horizon: more debt for shorter periods, more equity as time lengthens.',
    funds: ['Short and medium duration debt funds', 'Hybrid / balanced advantage funds', 'Large-cap and flexi-cap equity funds (longer end)'],
    risk: 'Equity portions can fall in the short run. A longer horizon gives more time to ride out volatility but does not remove risk.',
    liquidity: 'Open-ended funds can generally be redeemed on any business day, subject to exit loads and tax rules of the scheme.',
  },
  long: {
    name: 'Long-term', tag: 'Wealth building',
    objective: 'Build wealth over a decade or more, benefiting from compounding and time in the market.',
    approach: 'Primarily equity-oriented, diversified across market segments, with a smaller debt allocation for stability.',
    funds: ['Flexi-cap and large & mid-cap funds', 'Mid / small-cap funds (as suitable)', 'Index funds', 'Select debt or hybrid funds'],
    risk: 'Higher market risk and larger swings along the way. Suited to investors who can stay invested through downturns.',
    liquidity: 'You can redeem when you choose, but exits during market lows may hurt outcomes. Exit loads and taxes apply per scheme.',
  },
  retirement: {
    name: 'Retirement', tag: '12+ years',
    objective: 'Grow a corpus for life after work and plan for how it may be drawn down later.',
    approach: 'Equity-heavy in the early years, gradually shifting towards stability as retirement approaches, reviewed periodically.',
    funds: ['Diversified equity funds', 'Hybrid and asset allocation funds', 'Debt funds for the glide path', 'Retirement-oriented schemes (where suitable)'],
    risk: 'Long-term goals face market, inflation and longevity risk. Allocation should match your age, income and other assets.',
    liquidity: 'Generally liquid, but some retirement-oriented schemes carry lock-ins. Review scheme terms before investing.',
  },
}
const mk = (id, label, group, name) => ({ id, label, group, name })
export const BASKETS = [
  mk('1m', '1 Month', 'short', 'Liquid Fund Basket'),
  mk('3m', '3 Months', 'short', 'Short-Term Basket'),
  mk('6m', '6 Months', 'short', 'Short-Term Basket'),
  mk('8m', '8 Months', 'short', 'Short-Term Basket'),
  mk('1y', '1 Year', 'medium', '1 Year Basket'),
  mk('3y', '3 Years', 'medium', '3 Years Basket'),
  mk('5y', '5 Years', 'medium', '5 Years Basket'),
  mk('7y', '7 Years', 'medium', '7 Years Basket'),
  mk('10y', '10 Years', 'long', '10 Years Basket'),
  mk('12y', '12 Years', 'long', '12 Years Basket'),
  mk('ret', '12+ Years', 'retirement', 'Retirement Basket'),
]
export const AMOUNTS = ['Below ₹50,000', '₹50,000 – ₹5 lakh', '₹5 – ₹25 lakh', '₹25 lakh +']
export const OBJECTIVES = ['Keep money accessible', 'A specific goal', 'Grow wealth', 'Retirement']
export const RISKS = ['Conservative', 'Moderate', 'Aggressive']
export const STEPS = [
  ['Tell us your goals', 'Share your goals, amount, time horizon and requirements.'],
  ['Understand your risk profile', 'We learn your risk appetite, finances and preferences.'],
  ['Select your basket', 'Together we identify a basket that suits your needs.'],
  ['Invest in mutual funds', 'You invest in the schemes and keep ownership in your own folios.'],
  ['Professional monitoring', 'Our team keeps reviewing the basket and its underlying schemes.'],
  ['Rebalancing and updates', 'When required, we initiate rebalancing through the applicable authorised and compliant process.'],
]
export const FAQS = [
  ['Is Yours Wealth a SEBI-registered Investment Adviser?', 'No. Yours Wealth operates as a Mutual Fund Distributor (MFD) registered with AMFI. We are not a SEBI-registered Investment Adviser (RIA). Our baskets are distribution-led suggestions based on your stated needs.'],
  ['Who owns my mutual fund units?', 'You do. Units are held in your own folios/accounts with the respective Asset Management Companies, not pooled with ours.'],
  ['Is the investment horizon a lock-in?', 'No. Horizons are suggested, not mandatory. Redemption rules, exit loads and taxes depend on each scheme.'],
  ['Are returns guaranteed?', 'No. Mutual fund investments are subject to market risks, values can rise and fall, and past performance does not indicate future returns.'],
  ['What does rebalancing mean?', 'Over time, market moves and changing needs can shift a portfolio away from its intended mix. Rebalancing brings it back in line, or updates it, via transactions you authorise.'],
  ['How are the actual funds chosen?', 'Only after a suitability discussion and professional evaluation. The basket pages show categories of funds, not confirmed recommendations.'],
  ['Does it cost anything?', 'As a distributor we may earn commission from AMCs on regular plans. Details are shared before you invest. [Placeholder: add your commission disclosure]'],
]
const P = '[PLACEHOLDER]'
export const LEGAL = {
  Disclaimer: ['Mutual fund investments are subject to market risks. Read all scheme-related documents carefully.', 'Content on this website is for general information and education. It is not investment advice, an offer, or a solicitation. Baskets and fund categories shown are illustrative and are not confirmed recommendations.', 'Past performance is not indicative of future returns. Returns are not guaranteed and investment values may fluctuate.', 'Investment suitability depends on your financial circumstances and risk profile.'],
  'Risk Disclosure': ['Mutual funds are subject to market, credit, interest-rate, liquidity and concentration risks.', 'Schemes may impose exit loads and redemption rules. Please read the Scheme Information Document (SID), Statement of Additional Information (SAI) and Key Information Memorandum (KIM) before investing.', 'Suggested horizons are not lock-in periods and do not promise any outcome.'],
  'Distribution Disclosure': [`Yours Wealth operates as a Mutual Fund Distributor (MFD). AMFI Registration No. (ARN): ${P}. EUIN: ${P}.`, 'We are not a SEBI-registered Investment Adviser. We do not provide investment advisory services under the SEBI (Investment Advisers) Regulations, 2013.', 'We may receive commission from Asset Management Companies for distributing regular plans. Direct plans are available from AMCs without distributor commission. Details are available on request.', `[Add any further statutory disclosures required by SEBI/AMFI here. Registered entity name: ${P}]`],
  'Privacy Policy': ['We collect the details you submit in the enquiry form (name, email, mobile, investment preferences) to respond to your request.', 'We do not sell your data. We share it only with service providers needed to serve you or when legally required.', `To request access, correction or deletion, write to ${P}. [Have this policy reviewed against the Digital Personal Data Protection Act, 2023.]`],
  'Terms & Conditions': ['This website is provided for information only. Use of it does not create a client relationship until you complete onboarding and sign the applicable documents.', 'We try to keep information accurate but make no warranty of completeness. Mutual fund terms are set by the AMCs and may change.', `Governing law and jurisdiction: ${P}.`],
  'Grievance Redressal': ['Write to us first so we can resolve your concern.', `Grievance officer: ${P}. Email: ${P}. Phone: ${P}. Address: ${P}.`, 'If unresolved, you may approach the AMC, AMFI (amfiindia.com), or file a complaint on SEBI SCORES (scores.sebi.gov.in) and the ODR portal (smartodr.in).'],
}

