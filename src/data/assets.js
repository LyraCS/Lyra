import aboutBgImage from "../assets/about.jpg";
import contactBgImage from "../assets/contact.jpg";
import projectsBgImage from "../assets/projects.jpg";
import skillsBgImage from "../assets/skillsbg.jpg";

import aboutBgMobile from "../assets/mobile/about-mobile.jpg";
import contactBgMobile from "../assets/mobile/contact-mobile.jpg";
import projectsBgMobile from "../assets/mobile/projects-mobile.jpg";
import skillsBgMobile from "../assets/mobile/skillsbg-mobile.jpg";
import bgIntroMobile from "../assets/mobile/bg-intro-mobile.mp4";
import bgLoopMobile from "../assets/mobile/bg-loop-mobile.mp4";
import bgPosterMobile from "../assets/mobile/bg-loop-poster-mobile.jpg";
import profile480 from "../assets/mobile/profile-480.jpg";

export const ABOUT_BG_IMAGE = { desktop: aboutBgImage, mobile: aboutBgMobile };
export const CONTACT_BG_IMAGE = { desktop: contactBgImage, mobile: contactBgMobile };
export const PROJECTS_BG_IMAGE = { desktop: projectsBgImage, mobile: projectsBgMobile };
export const SKILLS_BG_IMAGE = { desktop: skillsBgImage, mobile: skillsBgMobile };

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
