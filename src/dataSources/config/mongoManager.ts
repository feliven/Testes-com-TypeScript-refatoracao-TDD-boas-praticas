import { Collection, MongoClient } from "mongodb";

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

  public async close() {
    if (this.client) {
      await this.client.close();
      this.client = undefined;
    }
  }

  public getCollection(name: string): Collection {
    if (!this.client) {
      throw new Error("MongoDB Client não está conectado");
    }

    return this.client?.db().collection(name);
  }
}
