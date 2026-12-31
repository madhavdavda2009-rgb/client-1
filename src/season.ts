// Single switch for seasonal themes. Set to null after the festive window to restore the evergreen site.
export type SeasonId = 'new-year-2027' | null;

export const ACTIVE_SEASON: SeasonId = 'new-year-2027';
export const isNewYear = ACTIVE_SEASON === 'new-year-2027';
export const SEASON_TITLE = 'Happy New Year';
export const SEASON_GREETING = 'Happy New Year 2027';
