import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@smartlens/shared';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class DBService extends PrismaClient implements OnModuleDestroy, OnModuleInit {

  public client: any

  constructor() {
    const DB_URL = process.env.DATABASE_URL;
    // if (!DB_URL) {
    //   console.error('DB_URL is not defined');
    // }
    const adapter = new PrismaPg({
      connectionString: DB_URL
    });
    // this.client = new PrismaClient({ adapter });
    super({adapter});
  }

  async onModuleInit() {
    await this.$connect();
    console.log('DBService initialized');

    const source = await this.newsSource.findMany();
    console.log('Found sources:', source);
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
