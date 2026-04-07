# Project Baseline: V2.0

This version represents the stable baseline for the Modelli Mühendislik web application.

## Key Features & State
- **Navigation:** Updated to point "Hizmetlerimiz" to the Blog/Resource Center section.
- **Footer:** Consolidated into `AltMenu.tsx` with social media icons in brand colors and KVKK legal modal.
- **Hero Section:** Includes an `InteractiveBackground` component for a modern, dynamic look.
- **Contact Section:** Updated with "Bize Gelin" heading and specific brand blue (`#3366FF`) for primary buttons.
- **Stability:** All import errors resolved; `lint` script added to `package.json` for type checking.

## Instructions for Future Agents
- Maintain the `AltMenu.tsx` as the primary footer.
- Ensure any new navigation links follow the smooth-scroll pattern established in `UstMenu.tsx` and `AltMenu.tsx`.
- Keep the `InteractiveBackground` as a key visual element in the `Main.tsx` (Hero) section.
