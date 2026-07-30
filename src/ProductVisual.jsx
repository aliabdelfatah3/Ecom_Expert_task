import React from "react";

const imageMap = {
  "wyze-cam-v4": "/images/wyze-cam-v4.jpg",
  "wyze-cam-pan-v3": "/images/wyze-cam-pan-v3.jpg",
  "wyze-cam-floodlight-v2": "/images/wyze-cam-floodlight-v2.jpg",
  "wyze-duo-cam-doorbell": "/images/wyze-duo-cam-doorbell.jpg",
  "wyze-battery-cam-pro": "/images/wyze-battery-cam-pro.jpg",
  "wyze-motion-sensor": "/images/wyze-motion-sensor.jpg",
};

export function ProductVisual({ kind }) {
  const imgSrc = imageMap[kind];

  if (imgSrc) {
    return (
      <img
        src={imgSrc}
        alt={kind}
        className="product-visual-img"
        loading="lazy"
      />
    );
  }

  switch (kind) {
    case "wyze-sense-hub":
      return (
        <svg className="product-visual-svg" viewBox="0 0 120 100" fill="none">
          <rect x="46" y="15" width="4" height="25" rx="2" fill="#D5D8E2" />
          <rect x="70" y="15" width="4" height="25" rx="2" fill="#D5D8E2" />
          <rect
            x="36"
            y="35"
            width="48"
            height="48"
            rx="8"
            fill="#F4F5F8"
            stroke="#CBD0DC"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="59" r="4" fill="#502AEB" />
          <path
            d="M52 46 L60 41 L68 46"
            stroke="#9EA3B4"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "wyze-microsd-card":
      return (
        <svg className="product-visual-svg" viewBox="0 0 120 100" fill="none">
          <path
            d="M42 25 L70 25 L78 33 L78 75 L42 75 Z"
            fill="#1C1F26"
            stroke="#333742"
            strokeWidth="1.5"
          />
          <rect x="48" y="32" width="16" height="10" rx="1" fill="#F1C40F" />
          <text
            x="60"
            y="55"
            fontSize="7"
            fontWeight="bold"
            fill="#FFFFFF"
            textAnchor="middle"
          >
            WYZE
          </text>
          <text x="60" y="66" fontSize="6" fill="#9EA3B4" textAnchor="middle">
            256GB
          </text>
        </svg>
      );

    case "cam-unlimited":
      return (
        <svg className="product-visual-svg" viewBox="0 0 120 100" fill="none">
          <path
            d="M60 20 L82 30 V50 C82 66 60 80 60 80 C60 80 38 66 38 50 V30 L60 20 Z"
            fill="#502AEB"
          />
          <path
            d="M60 24 L78 33 V48 C78 62 60 74 60 74 C60 74 42 62 42 48 V33 L60 24 Z"
            fill="#623CEA"
          />
          <text
            x="60"
            y="52"
            fontSize="9"
            fontWeight="bold"
            fill="#FFFFFF"
            textAnchor="middle"
          >
            Cam
          </text>
        </svg>
      );

    case "fast-shipping":
      return (
        <svg className="product-visual-svg" viewBox="0 0 120 100" fill="none">
          <rect x="35" y="35" width="35" height="25" rx="3" fill="#25A672" />
          <path d="M70 42 L82 42 L88 50 L88 60 L70 60 Z" fill="#1C8658" />
          <circle cx="48" cy="63" r="6" fill="#1C1F26" />
          <circle cx="78" cy="63" r="6" fill="#1C1F26" />
          <path
            d="M25 45 L32 45 M22 52 L30 52"
            stroke="#25A672"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <svg className="product-visual-svg" viewBox="0 0 120 100" fill="none">
          <rect x="36" y="26" width="48" height="48" rx="8" fill="#E2E4EB" />
        </svg>
      );
  }
}

export function VariantIcon({ colorId }) {
  const isDark = colorId === "black";
  const isGrey = colorId === "grey";
  const bodyColor = isDark ? "#22242B" : isGrey ? "#8E929E" : "#F6F5F1";
  const strokeColor = isDark ? "#111317" : "#C5C8D4";
  const lensColor = isDark ? "#000000" : "#1C1F26";

  return (
    <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
      <rect x="6" y="15" width="8" height="2" rx="1" fill={strokeColor} />
      <rect x="9" y="13" width="2" height="3" fill={strokeColor} />
      <rect
        x="4"
        y="3"
        width="12"
        height="11"
        rx="2.5"
        fill={bodyColor}
        stroke={strokeColor}
        strokeWidth="1"
      />
      <circle cx="10" cy="8.5" r="3.5" fill={lensColor} />
      <circle cx="9.5" cy="8" r="1" fill="#3B82F6" opacity="0.9" />
    </svg>
  );
}
