import { Controller, Get, Param, Query } from '@nestjs/common';
import { ClashRoyaleService } from './clash-royale.service';

/**
 * Controller 계층
 * HTTP 요청을 받아서 Service에 전달하고 응답을 반환
 */
@Controller('api/v1')
export class ClashRoyaleController {
  constructor(private readonly clashRoyaleService: ClashRoyaleService) {}

  /**
   * 플레이어 정보 조회
   * GET /api/v1/players/:tag
   *
   * @param tag - 플레이어 태그 (# 포함 또는 미포함 모두 가능)
   * @param summary - true면 요약 정보만 반환 (Flutter 앱용)
   *
   * @example
   * GET /api/v1/players/ABC123
   * GET /api/v1/players/%23ABC123
   * GET /api/v1/players/ABC123?summary=true
   */
  @Get('players/:tag')
  async getPlayer(
    @Param('tag') tag: string,
    @Query('summary') summary?: string,
  ) {
    if (summary === 'true') {
      return this.clashRoyaleService.getPlayerSummary(tag);
    }
    return this.clashRoyaleService.getPlayer(tag);
  }

  /**
   * 플레이어 배틀 로그 조회
   * GET /api/v1/players/:tag/battlelog
   *
   * @param tag - 플레이어 태그
   * @param summary - true면 요약 정보만 반환 (Flutter 앱용)
   *
   * @example
   * GET /api/v1/players/ABC123/battlelog
   * GET /api/v1/players/ABC123/battlelog?summary=true
   */
  @Get('players/:tag/battlelog')
  async getPlayerBattleLog(
    @Param('tag') tag: string,
    @Query('summary') summary?: string,
  ) {
    if (summary === 'true') {
      return this.clashRoyaleService.getPlayerBattleSummary(tag);
    }
    return this.clashRoyaleService.getPlayerBattleLog(tag);
  }

  /**
   * 플레이어 다가오는 상자 조회
   * GET /api/v1/players/:tag/upcomingchests
   *
   * @param tag - 플레이어 태그
   */
  @Get('players/:tag/upcomingchests')
  async getPlayerUpcomingChests(@Param('tag') tag: string) {
    return this.clashRoyaleService.getPlayerUpcomingChests(tag);
  }

  /**
   * 플레이어 전적 통계 조회
   * GET /api/v1/players/:tag/stats
   *
   * @param tag - 플레이어 태그
   *
   * @returns 전체 승률, 최근 승률, 평균 크라운 등
   */
  @Get('players/:tag/stats')
  async getPlayerStats(@Param('tag') tag: string) {
    return this.clashRoyaleService.getPlayerStats(tag);
  }

  /**
   * 서버 상태 확인 (Health Check)
   * GET /api/v1/health
   */
  @Get('health')
  healthCheck() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'clash-royale-api',
    };
  }
}
