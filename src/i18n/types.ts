export type Lang = "es" | "en";

export type Dict = {
  meta: { title: string; description: string };
  topbar: { lang: string; cmd: string; help: string; status: string };
  hero: {
    tagline1: string;
    tagline2: string;
    chipsLabel: string;
    chips: string[];                     // command labels in this language
    lastLogin: string;                   // prefix; date appended dynamically
    promptHint: string;                  // mobile "tap to type" hint
  };
  sections: {
    experience: string;
    projects: string;
    skills: string;
    about: string;
    contact: string;
  };
  experience: { onPresent: string; expand: string; collapse: string };
  projects: { lsTitle: string; preview: string; code: string; live: string };
  skills: { topHint: string; allHint: string; chipsTitle: string };
  about: {
    nameKey: string; locationKey: string; pronounsKey: string; roleKey: string;
    formacionKey: string; awardsKey: string; certsKey: string; languagesKey: string; vibesKey: string;
    photoCaption: string;
  };
  contact: { preferred: string; email: string; linkedin: string; github: string; schedule: string; copy: string; copied: string };
  commands: {
    notFound: (cmd: string) => string;
    panic: string; afterPanic: string;
    sudoDenied: string;
    editorWars: string;
    permissionDenied: string;
    cleared: string;
    welcome: string;
    help: { title: string; categories: { name: string; entries: { cmd: string; desc: string }[] }[] };
  };
  footer: { line: string };
};
