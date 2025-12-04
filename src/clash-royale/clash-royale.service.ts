import { Injectable } from '@nestjs/common';
import { ClashRoyaleRepository } from './clash-royale.repository';
import {
  PlayerDto,
  PlayerSummaryDto,
  BattleLogDto,
  BattleSummaryDto,
} from './dto';

/**
 * Service 계층
 * 비즈니스 로직을 담당
 * Repository에서 받은 원시 데이터를 가공하여 Controller에 전달
 */
@Injectable()
export class ClashRoyaleService {
  constructor(private readonly clashRoyaleRepository: ClashRoyaleRepository) {}

  /**
   * 플레이어 전체 정보 조회
   */
  async getPlayer(playerTag: string): Promise<PlayerDto> {
    return this.clashRoyaleRepository.getPlayer(playerTag);
  }

  /**
   * 플레이어 요약 정보 조회 (Flutter 앱용)
   */
  async getPlayerSummary(playerTag: string): Promise<PlayerSummaryDto> {
    const player = await this.clashRoyaleRepository.getPlayer(playerTag);

    const totalGames = player.wins + player.losses;
    const winRate = totalGames > 0 ? (player.wins / totalGames) * 100 : 0;

    return {
      tag: player.tag,
      name: player.name,
      level: player.expLevel,
      trophies: player.trophies,
      bestTrophies: player.bestTrophies,
      wins: player.wins,
      losses: player.losses,
      winRate: Math.round(winRate * 100) / 100,
      clanName: player.clan?.name,
      clanTag: player.clan?.tag,
      arenaName: player.arena?.name || 'Unknown',
    };
  }

  /**
   * 플레이어 배틀 로그 전체 조회
   */
  async getPlayerBattleLog(playerTag: string): Promise<BattleLogDto[]> {
    return this.clashRoyaleRepository.getPlayerBattleLog(playerTag);
  }

  /**
   * 플레이어 배틀 로그 요약 조회 (Flutter 앱용)
   */
  async getPlayerBattleSummary(playerTag: string): Promise<BattleSummaryDto[]> {
    const battles =
      await this.clashRoyaleRepository.getPlayerBattleLog(playerTag);

    return battles.map((battle) => {
      const player = battle.team[0];
      const opponent = battle.opponent[0];

      let result: 'win' | 'lose' | 'draw';
      if (player.crowns > opponent.crowns) {
        result = 'win';
      } else if (player.crowns < opponent.crowns) {
        result = 'lose';
      } else {
        result = 'draw';
      }

      return {
        battleTime: battle.battleTime,
        gameMode: battle.gameMode?.name || 'Unknown',
        arenaName: battle.arena?.name || 'Unknown',
        result,
        playerCrowns: player.crowns,
        opponentCrowns: opponent.crowns,
        trophyChange: player.trophyChange,
        opponentName: opponent.name,
        opponentClan: opponent.clan?.name,
        playerDeck: player.cards.map((card) => card.name),
        opponentDeck: opponent.cards.map((card) => card.name),
      };
    });
  }

  /**
   * 플레이어 다가오는 상자 조회
   */
  async getPlayerUpcomingChests(playerTag: string): Promise<any> {
    return this.clashRoyaleRepository.getPlayerUpcomingChests(playerTag);
  }

  /**
   * 플레이어 전적 통계
   */
  async getPlayerStats(playerTag: string): Promise<{
    totalBattles: number;
    wins: number;
    losses: number;
    draws: number;
    winRate: number;
    recentWinRate: number;
    averageCrowns: number;
  }> {
    const [player, battles] = await Promise.all([
      this.clashRoyaleRepository.getPlayer(playerTag),
      this.clashRoyaleRepository.getPlayerBattleLog(playerTag),
    ]);

    // 최근 배틀 통계 계산
    let recentWins = 0;
    let recentLosses = 0;
    let totalCrowns = 0;

    battles.forEach((battle) => {
      const playerData = battle.team[0];
      const opponentData = battle.opponent[0];

      totalCrowns += playerData.crowns;

      if (playerData.crowns > opponentData.crowns) {
        recentWins++;
      } else if (playerData.crowns < opponentData.crowns) {
        recentLosses++;
      }
    });

    const recentTotal = recentWins + recentLosses;
    const recentWinRate =
      recentTotal > 0 ? (recentWins / recentTotal) * 100 : 0;
    const averageCrowns = battles.length > 0 ? totalCrowns / battles.length : 0;

    const totalGames = player.wins + player.losses;
    const winRate = totalGames > 0 ? (player.wins / totalGames) * 100 : 0;

    return {
      totalBattles: player.battleCount,
      wins: player.wins,
      losses: player.losses,
      draws: player.battleCount - player.wins - player.losses,
      winRate: Math.round(winRate * 100) / 100,
      recentWinRate: Math.round(recentWinRate * 100) / 100,
      averageCrowns: Math.round(averageCrowns * 100) / 100,
    };
  }
}
