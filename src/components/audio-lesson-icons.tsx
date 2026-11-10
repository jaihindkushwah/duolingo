import React from "react";
import Svg, { Line, Path, Rect } from "react-native-svg";

interface IconProps {
  color?: string;
  size?: number;
}

/**
 * Top header video camera icon with rounded body and lens.
 */
export function HeaderVideoIcon({ color = "#1E293B", size = 20 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x="3"
        y="6"
        width="13"
        height="12"
        rx="3"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16 10L20.5 7.5V16.5L16 14"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Top header notification / sound bell icon.
 */
export function HeaderBellIcon({ color = "#1E293B", size = 20 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 8A6 6 0 0 0 6 8C6 15 3 17 3 17H21S18 15 18 8"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M13.73 21A2 2 0 0 1 10.27 21"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Speaker sound icon with emitting waves for speech bubble.
 */
export function SpeakerSoundIcon({ color = "#5856D6", size = 24 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M11 5L6 9H2V15H6L11 19V5Z"
        fill={color}
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M15.54 8.46C16.48 9.4 17 10.68 17 12C17 13.32 16.48 14.6 15.54 15.54"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M19.07 4.93C20.94 6.81 22 9.35 22 12C22 14.65 20.94 17.19 19.07 19.07"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Bottom control 1: Video Camera icon.
 */
export function CameraControlIcon({ color = "#1E293B", size = 26 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x="2"
        y="6"
        width="13"
        height="12"
        rx="3"
        fill={color}
      />
      <Path
        d="M15 10.5L21 6.5V17.5L15 13.5V10.5Z"
        fill={color}
      />
    </Svg>
  );
}

/**
 * Bottom control 2: Microphone icon.
 */
export function MicControlIcon({ color = "#1E293B", size = 26 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x="9"
        y="3"
        width="6"
        height="11"
        rx="3"
        stroke={color}
        strokeWidth="2.2"
      />
      <Path
        d="M5 10V11C5 14.866 8.134 18 12 18C15.866 18 19 14.866 19 11V10"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <Line
        x1="12"
        y1="18"
        x2="12"
        y2="22"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <Line
        x1="8"
        y1="22"
        x2="16"
        y2="22"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Bottom control 3: Subtitles / translation `文A` icon.
 */
export function SubtitlesControlIcon({ color = "#1E293B", size = 26 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Horizontal top bar */}
      <Path
        d="M4 6H13M8.5 6V8"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Curved stroke for Asian character */}
      <Path
        d="M6 9C7.5 12 10 14 13 15"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Path
        d="M11 10C9.5 12 7.5 13.5 5 14.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Letter 'A' */}
      <Path
        d="M14 20L17.5 11L21 20"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M15.2 17H19.8"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Bottom control 4: End call telephone receiver hanging down.
 */
export function EndCallPhoneIcon({ color = "#FFFFFF", size = 28 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 14C5.5 12.5 8 11.5 12 11.5C16 11.5 18.5 12.5 20 14C20.8 14.8 20.8 16.1 19.9 16.8L18.4 18C17.6 18.6 16.5 18.5 15.8 17.7L14.7 16.4C14.3 15.9 13.6 15.7 13 15.9C12.3 16.1 11.7 16.1 11 15.9C10.4 15.7 9.7 15.9 9.3 16.4L8.2 17.7C7.5 18.5 6.4 18.6 5.6 18L4.1 16.8C3.2 16.1 3.2 14.8 4 14Z"
        fill={color}
      />
    </Svg>
  );
}

/**
 * Top left chevron `<` navigation arrow.
 */
export function ChevronLeftIcon({ color = "#0D132B", size = 22 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 18L9 12L15 6"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
