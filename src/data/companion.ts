import { companionDialogues } from './i18n';

export interface CompanionConfig {
  spriteSrc: string;
  spriteAlt: string;
  dialogues: {
    default: string[];
    routes: Record<string, string[]>;
  };
}

export const companionConfig: CompanionConfig = {
  spriteSrc: '/images/companion-sheet.png',
  spriteAlt: 'Companion illustration sprite',
  dialogues: companionDialogues.en,
};
