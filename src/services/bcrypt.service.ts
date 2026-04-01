import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class BcryptService {
  constructor(private configService: ConfigService) {}

  private getSaltRounds(): number {
    return this.configService.get<number>('BCRYPT_ROUNDS', 10);
  }

  async hash(password: string): Promise<string> {
    const saltRounds = this.getSaltRounds();
    return bcrypt.hash(password, saltRounds);
  }

  async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
