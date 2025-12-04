# Clash Royale 전적 조회 API 서버

Flutter 앱에서 Clash Royale 플레이어 전적을 조회할 수 있는 백엔드 서버입니다.

## 목차
1. [필수 준비물](#1-필수-준비물)
2. [Clash Royale API 키 발급받기](#2-clash-royale-api-키-발급받기)
3. [프로젝트 설치 및 실행](#3-프로젝트-설치-및-실행)
4. [API 테스트하기](#4-api-테스트하기)
5. [Flutter 앱에서 사용하기](#5-flutter-앱에서-사용하기)
6. [AWS 배포하기](#6-aws-배포하기)
7. [API 문서](#7-api-문서)
8. [문제 해결](#8-문제-해결)

---

## 1. 필수 준비물

### Node.js 설치 확인
터미널을 열고 아래 명령어를 입력하세요:
```bash
node --version
```

`v18.x.x` 이상이 나오면 OK!

만약 설치 안 되어 있다면:
- Mac: https://nodejs.org 에서 LTS 버전 다운로드
- 또는 Homebrew: `brew install node`

---

## 2. Clash Royale API 키 발급받기

### Step 1: 내 공인 IP 확인하기
브라우저에서 아래 중 하나 검색:
- Google에서 "내 IP" 검색
- 또는 https://whatismyipaddress.com 접속

나온 IP를 메모해두세요 (예: `123.45.67.89`)

### Step 2: Clash Royale 개발자 사이트 가입
1. https://developer.clashroyale.com 접속
2. "Register" 클릭하여 계정 생성
3. 이메일 인증 완료

### Step 3: API 키 생성
1. 로그인 후 "My Keys" 클릭
2. "Create New Key" 클릭
3. 아래 정보 입력:
   - **Name**: 아무거나 (예: `my-clash-api`)
   - **Description**: 아무거나 (예: `전적 조회용`)
   - **Allowed IP Addresses**: Step 1에서 확인한 **공인 IP** 입력
4. "Create Key" 클릭
5. 생성된 키(긴 문자열) 복사해서 메모장에 저장

> 주의: 이 키는 입력한 IP에서만 동작합니다!
> 와이파이 바뀌면 IP도 바뀌어서 키가 안 될 수 있어요.

---

## 3. 프로젝트 설치 및 실행

### Step 1: 프로젝트 폴더로 이동
```bash
cd /Users/baekchansaem/Documents/personal/cr_history
```

### Step 2: 패키지 설치
```bash
npm install
```
(처음 한 번만 하면 됩니다)

### Step 3: API 키 설정
`.env` 파일을 열고 `your_api_key_here` 부분을 발급받은 키로 교체:

```bash
# .env 파일 내용
CLASH_ROYALE_API_KEY=eyJ0eXAiOiJKV1QiLCJhbGciOi...여기에_발급받은_키_붙여넣기
PORT=3000
NODE_ENV=development
```

### Step 4: 서버 실행
```bash
npm run start:dev
```

아래처럼 나오면 성공!
```
╔════════════════════════════════════════════════════════╗
║  Clash Royale API Server is running!                   ║
║  - Local:    http://localhost:3000                     ║
║  - Health:   http://localhost:3000/api/v1/health       ║
╚════════════════════════════════════════════════════════╝
```

### 서버 종료하기
터미널에서 `Ctrl + C`

---

## 4. API 테스트하기

서버가 실행 중인 상태에서 새 터미널 탭을 열고 테스트:

### 서버 상태 확인
```bash
curl http://localhost:3000/api/v1/health
```

성공 응답:
```json
{
  "success": true,
  "data": {
    "status": "ok",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "service": "clash-royale-api"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 플레이어 정보 조회
본인 클래시 로얄 태그로 테스트 (게임 내 프로필에서 확인 가능):
```bash
# 태그가 #ABC123인 경우 (# 빼고 입력)
curl "http://localhost:3000/api/v1/players/ABC123"
```

### 간단한 요약 정보만 조회 (Flutter 앱용)
```bash
curl "http://localhost:3000/api/v1/players/ABC123?summary=true"
```

### 배틀 로그 조회
```bash
curl "http://localhost:3000/api/v1/players/ABC123/battlelog"
```

### 전적 통계 조회
```bash
curl "http://localhost:3000/api/v1/players/ABC123/stats"
```

### 브라우저에서 테스트
브라우저 주소창에 직접 입력해도 됩니다:
```
http://localhost:3000/api/v1/players/ABC123?summary=true
```

---

## 5. Flutter 앱에서 사용하기

### API 클라이언트 클래스
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class ClashRoyaleApi {
  // 로컬 테스트용
  static const String baseUrl = 'http://localhost:3000/api/v1';

  // AWS 배포 후에는 이렇게 변경:
  // static const String baseUrl = 'http://your-server-ip:3000/api/v1';

  /// 플레이어 정보 조회
  static Future<Map<String, dynamic>> getPlayer(String tag) async {
    final cleanTag = tag.replaceAll('#', '');
    final response = await http.get(
      Uri.parse('$baseUrl/players/$cleanTag?summary=true'),
    );

    if (response.statusCode == 200) {
      final json = jsonDecode(response.body);
      return json['data'];
    } else {
      throw Exception('플레이어를 찾을 수 없습니다');
    }
  }

  /// 배틀 로그 조회
  static Future<List<dynamic>> getBattleLog(String tag) async {
    final cleanTag = tag.replaceAll('#', '');
    final response = await http.get(
      Uri.parse('$baseUrl/players/$cleanTag/battlelog?summary=true'),
    );

    if (response.statusCode == 200) {
      final json = jsonDecode(response.body);
      return json['data'];
    } else {
      throw Exception('배틀 로그를 불러올 수 없습니다');
    }
  }

  /// 전적 통계 조회
  static Future<Map<String, dynamic>> getStats(String tag) async {
    final cleanTag = tag.replaceAll('#', '');
    final response = await http.get(
      Uri.parse('$baseUrl/players/$cleanTag/stats'),
    );

    if (response.statusCode == 200) {
      final json = jsonDecode(response.body);
      return json['data'];
    } else {
      throw Exception('통계를 불러올 수 없습니다');
    }
  }
}
```

### 사용 예시
```dart
// 플레이어 정보 가져오기
final player = await ClashRoyaleApi.getPlayer('#ABC123');
print('이름: ${player['name']}');
print('트로피: ${player['trophies']}');
print('승률: ${player['winRate']}%');

// 배틀 로그 가져오기
final battles = await ClashRoyaleApi.getBattleLog('#ABC123');
for (var battle in battles) {
  print('${battle['result']}: ${battle['playerCrowns']} vs ${battle['opponentCrowns']}');
}
```

---

## 6. AWS 배포하기

로컬에서만 쓰면 본인 컴퓨터가 켜져 있을 때만 동작합니다.
앱을 출시하려면 AWS에 서버를 올려야 합니다.

### 방법 1: EC2 (가장 직접적인 방법)

#### Step 1: AWS 계정 생성
https://aws.amazon.com 에서 계정 생성

#### Step 2: EC2 인스턴스 생성
1. AWS Console → EC2 → "인스턴스 시작"
2. 이름: `clash-royale-api`
3. AMI: Amazon Linux 2023
4. 인스턴스 유형: t3.micro (프리티어 가능)
5. 키 페어: 새로 생성하고 `.pem` 파일 다운로드
6. 네트워크 설정 → 보안 그룹:
   - SSH (22번 포트): 내 IP
   - 사용자 지정 TCP (3000번 포트): 모든 IP (0.0.0.0/0)
7. "인스턴스 시작" 클릭

#### Step 3: Elastic IP 할당 (고정 IP)
1. EC2 → 네트워크 및 보안 → 탄력적 IP
2. "탄력적 IP 주소 할당" 클릭
3. 생성된 IP 선택 → "탄력적 IP 주소 연결" → 인스턴스 선택
4. **이 IP를 메모** (이게 서버의 고정 IP입니다)

#### Step 4: 서버에 접속
```bash
# 다운로드한 키 파일 권한 변경
chmod 400 your-key.pem

# SSH 접속 (IP는 Elastic IP로 변경)
ssh -i your-key.pem ec2-user@YOUR_ELASTIC_IP
```

#### Step 5: 서버 설정
```bash
# Node.js 설치
curl -fsSL https://rpm.nodesource.com/setup_22.x | sudo bash -
sudo yum install -y nodejs git

# 프로젝트 폴더 생성
mkdir ~/app && cd ~/app

# 프로젝트 파일 업로드 (로컬에서 실행)
# 방법 1: Git 사용
git clone YOUR_REPO_URL .

# 방법 2: 직접 복사 (로컬 터미널에서)
scp -i your-key.pem -r /Users/baekchansaem/Documents/personal/cr_history/* ec2-user@YOUR_ELASTIC_IP:~/app/
```

#### Step 6: 서버에서 실행
```bash
cd ~/app

# 의존성 설치
npm install

# .env 파일 생성 (API 키는 Elastic IP로 새로 발급!)
nano .env
# 아래 내용 입력 후 Ctrl+X, Y, Enter로 저장:
# CLASH_ROYALE_API_KEY=새로_발급받은_키
# PORT=3000
# NODE_ENV=production

# 빌드
npm run build

# PM2 설치 (서버 꺼도 계속 실행되게)
sudo npm install -g pm2

# 서버 실행
pm2 start dist/main.js --name clash-royale-api

# 서버 재시작 시 자동 실행 설정
pm2 save
pm2 startup
# 출력되는 명령어 복사해서 실행
```

#### Step 7: Clash Royale API 키 재발급
1. https://developer.clashroyale.com → My Keys
2. 새 키 생성
3. **Allowed IP Addresses에 Elastic IP 입력**
4. 생성된 키를 서버의 `.env` 파일에 입력
5. 서버 재시작: `pm2 restart clash-royale-api`

#### Step 8: 테스트
```bash
curl http://YOUR_ELASTIC_IP:3000/api/v1/health
```

---

## 7. API 문서

### 엔드포인트 목록

| 메서드 | 경로 | 설명 |
|--------|------|------|
| GET | `/api/v1/health` | 서버 상태 확인 |
| GET | `/api/v1/players/:tag` | 플레이어 정보 |
| GET | `/api/v1/players/:tag/battlelog` | 배틀 로그 |
| GET | `/api/v1/players/:tag/upcomingchests` | 다가오는 상자 |
| GET | `/api/v1/players/:tag/stats` | 전적 통계 |

### 쿼리 파라미터

| 파라미터 | 값 | 설명 |
|----------|------|------|
| `summary` | `true` | Flutter 앱용 간소화된 응답 |

### 응답 형식 (성공)
```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 응답 형식 (에러)
```json
{
  "success": false,
  "statusCode": 404,
  "message": "플레이어를 찾을 수 없습니다. 태그를 확인해주세요.",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 플레이어 요약 정보 예시 (`?summary=true`)
```json
{
  "tag": "#ABC123",
  "name": "Player1",
  "level": 14,
  "trophies": 6500,
  "bestTrophies": 7200,
  "wins": 1500,
  "losses": 1200,
  "winRate": 55.56,
  "clanName": "Best Clan",
  "clanTag": "#CLAN123",
  "arenaName": "Legendary Arena"
}
```

### 배틀 요약 정보 예시 (`?summary=true`)
```json
{
  "battleTime": "20240101T120000.000Z",
  "gameMode": "Ladder",
  "arenaName": "Legendary Arena",
  "result": "win",
  "playerCrowns": 3,
  "opponentCrowns": 1,
  "trophyChange": 30,
  "opponentName": "Enemy",
  "opponentClan": "Enemy Clan",
  "playerDeck": ["Hog Rider", "Fireball", ...],
  "opponentDeck": ["Golem", "Night Witch", ...]
}
```

---

## 8. 문제 해결

### "API key does not allow access from IP" 에러
- **원인**: Clash Royale API 키에 등록된 IP와 실제 요청 IP가 다름
- **해결**:
  1. 브라우저에서 "내 IP" 검색
  2. https://developer.clashroyale.com → My Keys
  3. 해당 키 삭제 후 새 키 생성 (새 IP로)

### 서버는 되는데 Flutter 앱에서 안 됨
- **원인**: Android 에뮬레이터에서 localhost가 안 됨
- **해결**: `localhost` 대신 `10.0.2.2` 사용 (Android 에뮬레이터용)
```dart
// Android 에뮬레이터용
static const String baseUrl = 'http://10.0.2.2:3000/api/v1';
```

### 배틀 로그가 비어있음
- **원인**: 해당 플레이어가 최근에 게임을 안 함
- **해결**: 정상입니다. 게임 후 다시 조회하세요.

### npm 명령어가 안 됨
- **원인**: Node.js가 설치 안 됨
- **해결**: https://nodejs.org 에서 설치

### 서버 실행 시 포트 에러
- **원인**: 3000번 포트를 다른 프로그램이 사용 중
- **해결**: `.env` 파일에서 `PORT=3001`로 변경

---

## 명령어 요약

```bash
# 패키지 설치 (처음 한 번)
npm install

# 개발 모드 실행 (코드 수정 시 자동 재시작)
npm run start:dev

# 프로덕션 빌드
npm run build

# 프로덕션 실행
npm run start:prod
```

---

## 비용 참고

| 서비스 | 월 비용 |
|--------|---------|
| AWS EC2 t3.micro | 약 $8-10 |
| AWS EC2 프리티어 (12개월) | 무료 |
| Elastic IP (인스턴스에 연결됨) | 무료 |
| Elastic IP (연결 안 됨) | 시간당 $0.005 |
