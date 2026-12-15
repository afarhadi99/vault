// Vault catalog: plans, credit packs, feature flags, tracks, featured collection.
export const plans = [{"id":"free","label":"Free","cents":0,"features":["15 GB storage","Files and folders","Mobile access"]},{"id":"plus","label":"Vault+","cents":900,"features":["200 GB storage","Offline files","Priority support"]},{"id":"studio","label":"Vault Team","cents":1900,"features":["2 TB shared","Admin console","Version history"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Offline library","description":"Save content for offline access.","plan":"plus"},{"id":"highResolution","name":"High-resolution uploads","description":"Publish media up to 1,800 pixels on the longest edge.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Focus Lo-Fi", artist: "Study Beats", album: "Deep Focus", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "Rainy Window", artist: "Ambient Co", album: "Deep Focus", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "Mountain Air", artist: "Field Recordings", album: "Nature Sessions", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Focus Lo-Fi (Slowed)", artist: "Study Beats", album: "Deep Focus", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "Rainy Window (Live)", artist: "Ambient Co", album: "Deep Focus", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "Mountain Air (Remix)", artist: "Field Recordings", album: "Nature Sessions", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "Study Beats", album: "Deep Focus", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "Ambient Co", album: "Deep Focus", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "Field Recordings", album: "Nature Sessions", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "Study Beats", album: "Deep Focus", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "Rainy Window — Extended", artist: "Ambient Co", album: "Deep Focus", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "Mountain Air — Deluxe Mix", artist: "Field Recordings", album: "Nature Sessions", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = null;

export const collection = [
  { id: 'lake', title: "Offsite-2026.jpg", place: "Team drive", alt: "A misty forest" },
  { id: 'shore', title: "Summit-keynote.jpg", place: "Team drive", alt: "An alpine lake" },
  { id: 'ridge', title: "Brand-refresh.jpg", place: "Team drive", alt: "An autumn forest" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
