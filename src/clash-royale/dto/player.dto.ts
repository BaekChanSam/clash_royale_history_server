// 플레이어 기본 정보 응답 DTO
export class PlayerDto {
  tag: string;
  name: string;
  expLevel: number;
  trophies: number;
  bestTrophies: number;
  wins: number;
  losses: number;
  battleCount: number;
  threeCrownWins: number;
  challengeCardsWon: number;
  challengeMaxWins: number;
  tournamentCardsWon: number;
  tournamentBattleCount: number;
  role?: string;
  donations: number;
  donationsReceived: number;
  totalDonations: number;
  warDayWins: number;
  clanCardsCollected: number;
  clan?: ClanSummaryDto;
  arena: ArenaDto;
  leagueStatistics?: LeagueStatisticsDto;
  currentDeck: CardDto[];
  cards: CardDto[];
  currentFavouriteCard?: CardDto;
  starPoints?: number;
  expPoints?: number;
}

export class ClanSummaryDto {
  tag: string;
  name: string;
  badgeId: number;
}

export class ArenaDto {
  id: number;
  name: string;
}

export class LeagueStatisticsDto {
  currentSeason?: SeasonDto;
  previousSeason?: SeasonDto;
  bestSeason?: SeasonDto;
}

export class SeasonDto {
  id?: string;
  trophies: number;
  bestTrophies?: number;
  rank?: number;
}

export class CardDto {
  name: string;
  id: number;
  level: number;
  maxLevel: number;
  count?: number;
  iconUrls: {
    medium: string;
  };
}

// Flutter 앱에서 사용하기 편한 간소화된 플레이어 정보
export class PlayerSummaryDto {
  tag: string;
  name: string;
  level: number;
  trophies: number;
  bestTrophies: number;
  wins: number;
  losses: number;
  winRate: number;
  clanName?: string;
  clanTag?: string;
  arenaName: string;
}
