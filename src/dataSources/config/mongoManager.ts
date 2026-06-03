import { MongoClient } from "mongodb";

export class MongoManager {
  private static instance: MongoManager;
  private client?: MongoClient;

  private constructor() {}

  public static getInstance(): MongoManager {
    if (!MongoManager.instance) {
      MongoManager.instance = new MongoManager();
    }
    return MongoManager.instance;
  }

  public async connect(url: string) {
    if (!this.client) {
      this.client = await MongoClient.connect(url);
    }
  }
}
