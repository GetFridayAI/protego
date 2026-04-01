import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import * as neo4j from 'neo4j-driver';
import { ConfigService } from '@nestjs/config';
import { LoggerService } from './logger.service';
import { interpolateMessage, INFO_MESSAGES } from '../common/messages';

@Injectable()
export class Neo4jService implements OnModuleInit, OnModuleDestroy {
  private driver: neo4j.Driver;

  constructor(
    private configService: ConfigService,
    private logger: LoggerService,
  ) {}

  async onModuleInit() {
    const scheme = this.configService.get<string>('NEO4J_SCHEME', 'neo4j');
    const host = this.configService.get<string>('NEO4J_HOST', 'localhost');
    const port = this.configService.get<number>('NEO4J_PORT', 7687);
    const username = this.configService.get<string>('NEO4J_USERNAME', 'neo4j');
    const password = this.configService.get<string>('NEO4J_PASSWORD', 'qwerty123456');

    const uri = `${scheme}://${host}:${port}`;
    
    this.driver = neo4j.driver(uri, neo4j.auth.basic(username, password));

    // Verify connectivity
    await this.driver.getServerInfo();
    this.logger.info(INFO_MESSAGES.NEO4J_CONNECTED);
  }

  async onModuleDestroy() {
    if (this.driver) {
      await this.driver.close();
    }
  }

  getDriver(): neo4j.Driver {
    return this.driver;
  }

  async executeQuery(query: string, parameters?: Record<string, any>) {
    const session = this.driver.session();
    try {
      const result = await session.run(query, parameters);
      return result;
    } catch (error) {
      throw error;
    } finally {
      await session.close();
    }
  }
}
