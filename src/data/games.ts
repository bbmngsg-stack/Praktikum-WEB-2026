export type FavoriteCharacter = { name: string | null; image?: string; role?: string; note?: string };
export type Game = { slug: string; name: string; short: string; characterLabel: string; cover?: string; playerAlias?: string; currentRank: string | null; highestRank: string | null; currentRankImage?: string; highestRankImage?: string; updatedAt?: string; favorites: [FavoriteCharacter, FavoriteCharacter, FavoriteCharacter] };
const empty = (): [FavoriteCharacter, FavoriteCharacter, FavoriteCharacter] => [{name: null}, {name: null}, {name: null}];
export const games: Game[] = [
 {slug:"valorant", name:"Valorant", short:"VAL", characterLabel:"Agents", currentRank:null, highestRank:null, favorites:empty()},
 {slug:"mobile-legends", name:"Mobile Legends: Bang Bang", short:"MLBB", characterLabel:"Heroes", currentRank:null, highestRank:null, favorites:empty()},
 {slug:"honor-of-kings", name:"Honor of Kings", short:"HOK", characterLabel:"Heroes", currentRank:null, highestRank:null, favorites:empty()},
 {slug:"wild-rift", name:"League of Legends: Wild Rift", short:"WR", characterLabel:"Champions", currentRank:null, highestRank:null, favorites:empty()},
];
