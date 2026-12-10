import aboutBgImage from "../assets/about.webp";
import aboutBgImage2 from "../assets/about2.webp";
import contactBgImage from "../assets/contact.webp";
import contactBgImage2 from "../assets/contact2.webp";
import projectsBgImage from "../assets/projects.webp";
import projectsBgImage2 from "../assets/projects2.webp";
import skillsBgImage from "../assets/skillsbg.webp";
import skillsBgImage2 from "../assets/skills2.webp";

import aboutBgMobile from "../assets/mobile/about-mobile.webp";
import aboutBgMobile2 from "../assets/mobile/about2-mobile.webp";
import contactBgMobile from "../assets/mobile/contact-mobile.webp";
import contactBgMobile2 from "../assets/mobile/contact2-mobile.webp";
import projectsBgMobile from "../assets/mobile/projects-mobile.webp";
import projectsBgMobile2 from "../assets/mobile/projects2-mobile.webp";
import skillsBgMobile from "../assets/mobile/skillsbg-mobile.webp";
import skillsBgMobile2 from "../assets/mobile/skills2-mobile.webp";
import bgIntroMobile from "../assets/mobile/bg-intro-mobile.mp4";
import bgLoopMobile from "../assets/mobile/bg-loop-mobile.mp4";
import bgPosterMobile from "../assets/mobile/bg-loop-poster-mobile.webp";
import profile480 from "../assets/mobile/profile-480.webp";

export const ABOUT_BG_IMAGE = { desktop: aboutBgImage, mobile: aboutBgMobile };
export const ABOUT_BG_IMAGE_ALT = { desktop: aboutBgImage2, mobile: aboutBgMobile2 };
export const CONTACT_BG_IMAGE = { desktop: contactBgImage, mobile: contactBgMobile };
export const CONTACT_BG_IMAGE_ALT = { desktop: contactBgImage2, mobile: contactBgMobile2 };
export const PROJECTS_BG_IMAGE = { desktop: projectsBgImage, mobile: projectsBgMobile };
export const PROJECTS_BG_IMAGE_ALT = { desktop: projectsBgImage2, mobile: projectsBgMobile2 };
export const SKILLS_BG_IMAGE = { desktop: skillsBgImage, mobile: skillsBgMobile };
export const SKILLS_BG_IMAGE_ALT = { desktop: skillsBgImage2, mobile: skillsBgMobile2 };

export function pickRandomBg(primary, alt) {
  return Math.random() < 0.5 ? primary : alt;
}

export const MOBILE_BG_MEDIA = {
  introMp4: bgIntroMobile,
  loopMp4: bgLoopMobile,
  poster: bgPosterMobile
};

export const PROFILE_PHOTO_480 = profile480;

export const PROJECT_SCREENSHOT_PLACEHOLDERS = [
  projectsBgImage,
  skillsBgImage,
  aboutBgImage,
  contactBgImage
];
