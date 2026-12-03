export const STYLE_KEYWORDS =
  "Cinematic food documentary, 16:9, 4K, ultra-realistic, shallow depth of field, warm golden lighting, rich saturated colors, smooth stabilized camera movement, 24fps filmic look. Consistent visual style across all shots. No text overlays, no logos, no watermark.";

export const SUBJECT =
  "A complete, seamless demonstration of a pizza's journey — from raw dough to a delivered box at a customer's doorstep. Keep the same pizza (classic margherita) throughout. Same warm color grade across all shots. Continuous, logical flow from raw ingredients to final doorstep handoff.";

export const CAMERA_LANGUAGE =
  "Mix of macro close-ups, top-down overheads, slow push-ins, and smooth tracking shots. Slow motion for dough, sauce, and oven moments; natural speed for delivery.";

export const MOOD = "Cozy, appetizing, satisfying, premium food-documentary feel.";

export const NEGATIVE_PROMPT =
  "blurry, distorted hands, extra fingers, text, watermark, cartoon, low-res, flickering";

export type Shot = {
  number: number;
  title: string;
  description: string;
  camera: string;
};

export const SHOTS: Shot[] = [
  {
    number: 1,
    title: "Opening — Flour & Dough",
    description:
      "Close-up macro shot of flour dusting onto a wooden countertop in slow motion. Hands knead and stretch fresh pizza dough. Soft window light, flour particles floating in the air.",
    camera: "Macro close-up · slow motion · soft window light",
  },
  {
    number: 2,
    title: "Sauce & Toppings",
    description:
      "Overhead top-down shot of red sauce being spread in a spiral on the dough, followed by mozzarella, basil, and toppings being placed with precision. Vibrant colors, satisfying detail.",
    camera: "Top-down overhead · satisfying detail",
  },
  {
    number: 3,
    title: "Into the Oven",
    description:
      "The assembled pizza slides off a wooden peel into a glowing wood-fired brick oven. Flames flicker in the background. Camera pushes in toward the oven mouth, warm orange glow.",
    camera: "Slow push-in · warm orange glow",
  },
  {
    number: 4,
    title: "Baking",
    description:
      "Time-lapse or slow-motion shot inside the oven — crust puffing, cheese bubbling, edges charring golden-brown. Embers glow.",
    camera: "Time-lapse / slow motion · embers glow",
  },
  {
    number: 5,
    title: "Out of the Oven",
    description:
      "The pizza is pulled out on the peel, steaming. Slow, satisfying reveal as it's lifted toward camera.",
    camera: "Slow reveal · steaming",
  },
  {
    number: 6,
    title: "Slicing & Boxing",
    description:
      "A knife or cutter slices the pizza into even pieces. The pizza is placed into a kraft cardboard pizza box and the lid closes.",
    camera: "Close-up · steady cam",
  },
  {
    number: 7,
    title: "Out for Delivery",
    description:
      "A delivery courier carries the box out to a scooter/car (or bicycle), night city streets, warm streetlights, motion blur as they ride.",
    camera: "Smooth tracking · night city · warm streetlights",
  },
  {
    number: 8,
    title: "Doorstep Delivery",
    description:
      "The courier walks up to a home's front door, rings the bell, hands the box to a smiling customer. The customer opens the box — steam rises — and lifts a slice. Warm, inviting porch light. Final hero shot: the perfect pizza, glowing and fresh.",
    camera: "Warm porch light · final hero shot",
  },
];

// Note: the full "Master Prompt" copy block is intentionally not rendered in the app.
