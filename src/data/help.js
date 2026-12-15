/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'NobIPTV Getting Started: Plan, Login & Player Setup',
    metaDescription: 'NobIPTV getting started in four steps: pick a plan, get your Xtream, M3U or MAG login, add a player and open 50,000+ channels in 4K. Free trial, 24/7 help.',
    intro: 'Day one in plain steps, from choosing a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order goes through',
        body: [
          'Choose your screens and length on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A team member answers, confirms the price and the payment method, then switches your line on. This website itself never collects payment.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The login you will be given',
        body: [
          'You receive one of three kinds of login: **Xtream Codes** (server address, username and password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most modern players because groups, guide and VOD load together. An M3U link opens in nearly any player, VLC included. A MAG portal is for MAG boxes only and is bound to the box’s MAC address.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'NobIPTV plays inside player apps made by other companies. The best choice depends on your device, so the team names one that works well on your model right now.',
          'Install it, then open the [guide for your device](/installation/). The player can sit on several devices; your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as they were sent. Logins are case-sensitive and a trailing space triggers an error. The first sync fetches the channel list and the guide, which may take a minute or two.',
          'Afterwards, mark your most-watched channels as favourites so they show up first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to check. It opens WhatsApp with those answers ready to send.',
          'The team replies with trial access. It costs nothing, and you only pick a plan if you like what you see. The [plan guide](/blog/pick-the-right-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'NobIPTV Troubleshooting: Buffering, Login & EPG Fixes',
    metaDescription: 'NobIPTV troubleshooting for the best IPTV experience: fix buffering, a rejected login, a blank EPG, a dead channel or a crashing app, with 24/7 WhatsApp help.',
    intro: 'Fast remedies for the faults we meet most. If none works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause downloads, game updates and other streams around the house.',
          'Check that you are inside your plan’s screen count, since a phone or second TV left playing counts too. The [buffering guide](/blog/stop-iptv-buffering/) covers each step in depth.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses my login',
        body: [
          'Retype the details by hand. Look out for capital letters, the digit 0 versus the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it through the [contact page](/contact/) and we will check your line and send the details again.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Find “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players show the guide only with an Xtream Codes login. If you use an M3U link, ask whether switching login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Open two or three other channels. If they play, just that channel is affected, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and go through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick, a full stick is the usual cause.',
          'If it still crashes, reinstall the player or ask the team for a different app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'NobIPTV Billing Help: Renewals, Screens & 5-Day Refund',
    metaDescription: 'NobIPTV billing help for the best IPTV plans: renewals, extra screens and the 5-day refund window explained. Plans from $35, 1 to 3 screens, no auto-renewal.',
    intro: 'Renewals, extra screens, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'A plan never renews by itself because this site stores no card details. Message the team before it ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen? Send your current plan details through the [contact page](/contact/) and the team explains how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you can ask for your money back. Conditions are listed in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or hand it out: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
