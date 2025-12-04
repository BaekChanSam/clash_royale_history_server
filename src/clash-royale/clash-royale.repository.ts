import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

/**
 * Repository 패턴 적용
 * Clash Royale 공식 API와의 통신을 담당하는 계층
 * 외부 API 호출 로직을 캡슐화하여 Service 계층과 분리
 */
@Injectable()
export class ClashRoyaleRepository {
  private readonly baseUrl: string;
  private readonly apiKey: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.get<string>('clashRoyale.baseUrl') ||
      'https://api.clashroyale.com/v1';
    this.apiKey = this.configService.get<string>('clashRoyale.apiKey') || '';
  }

  /**
   * 플레이어 태그를 URL 인코딩
   * # -> %23 변환
   */
  private encodePlayerTag(tag: string): string {
    // 이미 # 없이 온 경우 # 붙여서 인코딩
    const normalizedTag = tag.startsWith('#') ? tag : `#${tag}`;
    return encodeURIComponent(normalizedTag);
  }

  /**
   * API 요청 헤더 생성
   */
  private getHeaders() {
    return {
      Authorization: `Bearer ${this.apiKey}`,
      Accept: 'application/json',
    };
  }

  /**
   * 에러 핸들링
   */
  private handleError(error: AxiosError): never {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data as any;

      switch (status) {
        case 400:
          throw new HttpException(
            '잘못된 요청입니다. 플레이어 태그를 확인해주세요.',
            HttpStatus.BAD_REQUEST,
          );
        case 403:
          throw new HttpException(
            'API 키가 유효하지 않거나 IP가 허용되지 않았습니다.',
            HttpStatus.FORBIDDEN,
          );
        case 404:
          throw new HttpException(
            '플레이어를 찾을 수 없습니다. 태그를 확인해주세요.',
            HttpStatus.NOT_FOUND,
          );
        case 429:
          throw new HttpException(
            'API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.',
            HttpStatus.TOO_MANY_REQUESTS,
          );
        case 503:
          throw new HttpException(
            'Clash Royale API 서버가 점검 중입니다.',
            HttpStatus.SERVICE_UNAVAILABLE,
          );
        default:
          throw new HttpException(
            data?.message || 'Clash Royale API 오류가 발생했습니다.',
            status,
          );
      }
    }

    throw new HttpException(
      'Clash Royale API에 연결할 수 없습니다.',
      HttpStatus.SERVICE_UNAVAILABLE,
    );
  }

  /**
   * 플레이어 정보 조회
   */
  async getPlayer(playerTag: string): Promise<any> {
    const encodedTag = this.encodePlayerTag(playerTag);
    const url = `${this.baseUrl}/players/${encodedTag}`;

    try {
      const response = await firstValueFrom(
        this.httpService.get(url, { headers: this.getHeaders() }),
      );
      return response.data;
    } catch (error) {
      this.handleError(error as AxiosError);
    }
  }

  /**
   * 플레이어 배틀 로그 조회
   */
  async getPlayerBattleLog(playerTag: string): Promise<any[]> {
    const encodedTag = this.encodePlayerTag(playerTag);
    const url = `${this.baseUrl}/players/${encodedTag}/battlelog`;

    try {
      const response = await firstValueFrom(
        this.httpService.get(url, { headers: this.getHeaders() }),
      );
      return response.data;
    } catch (error) {
      this.handleError(error as AxiosError);
    }
  }

  /**
   * 플레이어 다가오는 상자 조회
   */
  async getPlayerUpcomingChests(playerTag: string): Promise<any> {
    const encodedTag = this.encodePlayerTag(playerTag);
    const url = `${this.baseUrl}/players/${encodedTag}/upcomingchests`;

    try {
      const response = await firstValueFrom(
        this.httpService.get(url, { headers: this.getHeaders() }),
      );
      return response.data;
    } catch (error) {
      this.handleError(error as AxiosError);
    }
  }
}
