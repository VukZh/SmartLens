import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';


import { PrismaClient } from '@smartlens/shared';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class DBService implements OnModuleDestroy, OnModuleInit {

  public client: any

  constructor() {
    const DB_URL = process.env.DATABASE_URL;
    if (!DB_URL) {
      console.error('DB_URL is not defined');
    }
    const adapter = new PrismaPg({
      connectionString: DB_URL
    });
    this.client = new PrismaClient({ adapter });
  }

  async onModuleInit() {
    await this.client.$connect();
    console.log('DBService initialized');

    const source = await this.client.newsSource.findMany();
    console.log('Found sources:', source);
  }

  async onModuleDestroy() {
    await this.client.$disconnect();
  }
}
