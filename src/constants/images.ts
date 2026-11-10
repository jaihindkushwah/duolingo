import androidIconBackground from "@/assets/images/android-icon-background.png";
import androidIconForeground from "@/assets/images/android-icon-foreground.png";
import androidIconMonochrome from "@/assets/images/android-icon-monochrome.png";
import appleIcon from "@/assets/images/apple-icon.png";
import earth from "@/assets/images/earth.png";
import facebookIcon from "@/assets/images/facebook-icon.png";
import favicon from "@/assets/images/favicon.png";
import googleIcon from "@/assets/images/google-icon.png";
import icon from "@/assets/images/icon.png";
import mascotAuth from "@/assets/images/mascot-auth.png";
import mascotWelcome from "@/assets/images/mascot-welcome.png";
import mascotLogo from "@/assets/images/moscot-logo.png";
import palace from "@/assets/images/palace.png";
import partialReactLogo from "@/assets/images/partial-react-logo.png";
import reactLogo from "@/assets/images/react-logo.png";
import splashIcon from "@/assets/images/splash-icon.png";
import streakFire from "@/assets/images/streak-fire.png";
import treasure from "@/assets/images/treasure.png";
import lessonHeroCafe from "@/assets/images/lesson-hero-cafe-clean.png";
import lessonIconCafe from "@/assets/images/lesson-icon-cafe.png";
import bookmarkRibbon from "@/assets/images/bookmark-ribbon.png";
import studentAvatar from "@/assets/images/student-avatar.png";
import aiTeacherFoxPreview from "@/assets/images/ai-teacher-fox-preview.png";
import aiTeacherCardBg from "@/assets/images/ai-teacher-clean-card.png";
import aiTeacherCleanCard from "@/assets/images/ai-teacher-clean-card.png";

// Placeholder portrait for AI Vision Teacher (Sofia)
const aiTeacherAvatar = {
  uri: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
};

// Lesson topic image placeholders for visual rich experience
export const lessonTopicPlaceholders = {
  cafe: lessonIconCafe,
  greetings: {
    uri: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=300&q=80",
  },
  dailyLife: {
    uri: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=300&q=80",
  },
  travel: {
    uri: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=300&q=80",
  },
  shopping: {
    uri: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=300&q=80",
  },
  family: {
    uri: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=300&q=80",
  },
  food: {
    uri: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80",
  },
  default: {
    uri: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=300&q=80",
  },
} as const;

export const images = {
  androidIconBackground,
  androidIconForeground,
  androidIconMonochrome,
  appleIcon,
  earth,
  facebookIcon,
  favicon,
  googleIcon,
  icon,
  mascotAuth,
  mascotWelcome,
  mascotLogo,
  palace,
  partialReactLogo,
  reactLogo,
  splashIcon,
  streakFire,
  treasure,
  lessonHeroCafe,
  lessonIconCafe,
  bookmarkRibbon,
  studentAvatar,
  aiTeacherFoxPreview,
  aiTeacherCardBg,
  aiTeacherCleanCard,
  aiTeacherAvatar,
  lessonTopicPlaceholders,
} as const;

export default images;
