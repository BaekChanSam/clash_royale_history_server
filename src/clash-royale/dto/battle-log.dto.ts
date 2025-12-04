// 배틀 로그 응답 DTO
export class BattleLogDto {
  type: string;
  battleTime: string;
  isLadderTournament: boolean;
  arena: {
    id: number;
    name: string;
  };
  gameMode: {
    id: number;
    name: string;
  };
  deckSelection: string;
  team: BattleParticipantDto[];
  opponent: BattleParticipantDto[];
  isHostedMatch?: boolean;
}

export class BattleParticipantDto {
  tag: string;
  name: string;
  startingTrophies?: number;
  trophyChange?: number;
  crowns: number;
  kingTowerHitPoints?: number;
  princessTowersHitPoints?: number[];
  clan?: {
    tag: string;
    name: string;
    badgeId: number;
  };
  cards: BattleCardDto[];
  supportCards?: BattleCardDto[];
  globalRank?: number;
}

export class BattleCardDto {
  name: string;
  id: number;
  level: number;
  maxLevel: number;
  iconUrls: {
    medium: string;
  };
}

// Flutter 앱에서 사용하기 편한 간소화된 배틀 정보
export class BattleSummaryDto {
  battleTime: string;
  gameMode: string;
  arenaName: string;
  result: 'win' | 'lose' | 'draw';
  playerCrowns: number;
  opponentCrowns: number;
  trophyChange?: number;
  opponentName: string;
  opponentClan?: string;
  playerDeck: string[];
  opponentDeck: string[];
}
