import { parse } from 'yaml';
import raw from '../content/site.yml?raw';

type NavItem = { href: string; label: string };

type SiteFile = {
  name: string;
  url: string;
  email: string;
  facebook: string;
  instagram: string;
  locale: string;
  regionLine: string;
  tagline: string;
  description: string;
  ogImage: string;
  logo: string;
  logoProfile: string;
  guidePdf: string;
  guidePdfDownloadName: string;
  footerLine: string;
  nav: NavItem[];
  footerLinks: NavItem[];
  forms: {
    searchlight: {
      businessName: string;
      town: string;
      email: string;
      newsletter: string;
      privacy: string;
      privacyOffer?: string;
      privacyLink: string;
      thanksHeading: string;
      thanksBody: string;
      thanksButton: string;
    };
    newsletter: {
      email: string;
      privacy: string;
      privacyLink: string;
    };
    contact: {
      name: string;
      email: string;
      business: string;
      businessOptional: string;
      message: string;
      privacy: string;
      privacyLink: string;
    };
  };
};

const data = parse(raw) as SiteFile;

export const site = {
  name: data.name,
  url: data.url,
  email: data.email,
  facebook: data.facebook,
  instagram: data.instagram,
  locale: data.locale,
  regionLine: data.regionLine,
  tagline: data.tagline,
  description: data.description,
  ogImage: data.ogImage,
  logo: data.logo,
  logoProfile: data.logoProfile,
  guidePdf: data.guidePdf,
  guidePdfDownloadName: data.guidePdfDownloadName,
  footerLine: data.footerLine,
};

export const nav = data.nav;
export const footerLinks = data.footerLinks;
export const forms = data.forms;
