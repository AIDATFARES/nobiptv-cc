/**
 * NobIPTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'NobIPTV',
  shortName: 'NobIPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Nob IPTV', 'NOBIPTV', 'Nob TV', 'nobiptv iptv', 'NobIPTV TV', 'nobiptv.cc'],
  contentUpdated: '2026-12-15',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.nobiptv.cc',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, sport and movies over your own internet line.',
  description:
    'NobIPTV is an IPTV subscription for viewers in the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD, an EPG guide and 24/7 WhatsApp help.',
  ogImage: '/og/nobiptv-share.png',
  themeColor: '#1b1b1d',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'NobIPTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, can you tell me which plan would suit my home?`,
  header: `Hello ${B}, one quick question before I order.`,
  support: `Hello ${B}, I am stuck on my setup and need a hand.`,
  help: (topic) => `Hello ${B}, I followed "${topic}" in the help centre and it did not solve it.`,
  installation: (device) => `Hello ${B}, I am setting up my ${device}. Can you guide me?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What is the next step?`,
  channels: `Hello ${B}, is a channel I follow part of your line-up?`,
  category: (name) => `Hello ${B}, tell me more about your ${name} section please.`,
  freeTrial: `Hello ${B}, I would like a free trial to test the service.`,
  reseller: (credits, price) =>
    credits
      ? `Hello ${B}, I am considering the ${credits}-credit reseller pack (${price}).`
      : `Hello ${B}, I would like to know how your reseller programme works.`,
  resellerDemo: `Hello ${B}, can you show me the reseller panel before I buy credits?`,
  footer: `Hello ${B}, I have a question for your team.`,
};
