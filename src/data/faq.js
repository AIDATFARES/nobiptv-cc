export const faqCategories = [
  {
    id: 'basics',
    title: 'About NobIPTV',
    items: [
      { q: 'What exactly is NobIPTV?', a: 'NobIPTV is a subscription for watching live television and on-demand titles through your internet line instead of a dish, aerial or cable box. A free player app on your TV, stick, phone or computer takes one login, then the whole line-up loads. Every common device has an [install guide](/installation/).' },
      { q: 'Is the name written NobIPTV, Nob IPTV or NOBIPTV?', a: 'People type it all three ways, and sometimes as Nob TV. They mean the same service, and any of those spellings should bring you to this website. We write it NobIPTV.' },
      { q: 'What is included in a subscription?', a: 'All plans carry the full line-up: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and the EPG guide. Only the length and the number of screens differ. The [channels page](/channels/) shows how everything is grouped.' },
      { q: 'Do I need a satellite dish or a cable box?', a: 'No. Broadband is the only connection needed, plus a [compatible device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Fill in the [trial form](/free-trial/) and the team sends test access on WhatsApp, so you can judge the picture on your own TV before you pay anything.' },
      { q: 'Where can I use it?', a: 'It is built for homes in the USA, Canada and Europe, and the line-up holds channels from many other countries too. If you live somewhere else, [ask first](/contact/) and you will get an honest answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'Which plan lengths exist?', a: 'You can choose 3, 6 or 12 months, with 1, 2 or 3 screens. The [pricing page](/pricing/) shows each total next to its monthly cost.' },
      { q: 'What counts as a screen?', a: 'A screen is one device playing at a given moment. You may install the app on as many devices as you want; the plan only limits how many play together.' },
      { q: 'Is the 2-screen plan better value than buying two?', a: 'Yes. Two screens cost 10% less than two separate single-screen plans of the same length.' },
      { q: 'Can I add a screen or extend my plan later?', a: 'Normally yes. [Message the team](/contact/) with your current plan and they will tell you how to add a screen or renew.' },
      { q: 'Does my plan renew on its own?', a: 'No. No card details are stored on this site, so nothing is charged automatically. You renew when you decide to, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone, iPad, Android phones and tablets, Windows PCs and Macs. Details are on the [devices page](/devices/).' },
      { q: 'Which player app is the right one?', a: 'That depends on your device. At order time the team names a player that runs well on your model, and the [login help](/support/getting-started/#login-details) explains what each kind of app needs.' },
      { q: 'Can I watch while travelling?', a: 'Yes. The login works on any internet connection, provided you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How will I receive my login?', a: 'Once your order is confirmed, the team posts Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Will I manage the setup myself?', a: 'Almost certainly. You install a player, type your details and wait for the first load. Each [guide](/installation/) takes a few minutes, and the team can stay with you in the chat if you hit a snag.' },
      { q: 'Does it include a programme guide?', a: 'Yes, an EPG is part of every plan and appears in apps that support one. If yours looks empty, try the [blank guide fix](/support/troubleshooting/#blank-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or order form](/order/). The team confirms the payment options and activates your line inside WhatsApp. This website never charges anything.' },
      { q: 'What if it does not work on my setup?', a: 'If a technical fault keeps you from watching and the team cannot fix it within 5 days of purchase, you may request a refund. See the [refund policy](/refund-policy/) for the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed do I need?', a: 'As a rule of thumb, 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable beats Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) lists every check in order.' },
      { q: 'A single channel will not play. What should I do?', a: 'Open two other channels first to rule out your connection, restart the app, then [send us the channel name](/contact/). More remedies are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. Real people reply to WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes, and it asks for no card. Your test access arrives on WhatsApp.' },
  { q: 'What is worth testing?', a: 'The live channels you really watch, the TV guide and the picture on your own device and connection. Name your must-have channels in the form, and read the [plan guide](/blog/pick-the-right-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial is over?', a: 'You are not charged. If you want to continue, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Select “MAG portal” in the form and send the MAC address from the label under the box when the team writes back.' },
];

export const resellerFaq = [
  { q: 'How much is one credit worth?', a: 'One credit buys one month of service for one client connection. A 12-month single-screen line takes 12 credits; a 3-month two-screen line takes 6.' },
  { q: 'Who decides my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get into the panel?', a: 'Choose a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my clients?', a: 'You are their first contact. The NobIPTV team backs you up 24/7 on WhatsApp, and your clients can read the public [install guides](/installation/).' },
];
