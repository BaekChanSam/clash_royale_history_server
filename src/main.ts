import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS 설정 (Flutter 앱에서 호출할 수 있도록)
  app.enableCors({
    origin: '*', // 프로덕션에서는 특정 도메인으로 제한 권장
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // 전역 파이프 (유효성 검증)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // 전역 필터 (에러 핸들링)
  app.useGlobalFilters(new HttpExceptionFilter());

  // 전역 인터셉터 (응답 포맷 통일)
  app.useGlobalInterceptors(new ResponseInterceptor());

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`
╔════════════════════════════════════════════════════════╗
║  Clash Royale API Server is running!                   ║
║  - Local:    http://localhost:${port}                     ║
║  - Health:   http://localhost:${port}/api/v1/health       ║
╚════════════════════════════════════════════════════════╝
  `);
}
bootstrap();
