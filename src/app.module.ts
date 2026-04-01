import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoginController } from './controllers/login.controller';
import { SignupController } from './controllers/signup.controller';
import { appConfig } from './config/app.config';
import { getEnvFilePath } from './config/env.loader';
import { AuthService } from './services/auth.service';
import { Neo4jService } from './services/neo4j.service';
import { RedisService } from './services/redis.service';
import { BcryptService } from './services/bcrypt.service';
import { LoggerService } from './services/logger.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: getEnvFilePath(),
      load: [appConfig],
    }),
  ],
  controllers: [AppController, LoginController, SignupController],
  providers: [
    AppService,
    AuthService,
    Neo4jService,
    RedisService,
    BcryptService,
    LoggerService,
  ],
})
export class AppModule {}
