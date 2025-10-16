import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class MockDataService {
  private data: any;

  constructor() {
    const filePath = path.join(__dirname, 'database.json');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    this.data = JSON.parse(fileContent);
  }

  getAll(collection: string) {
    return this.data[collection] || [];
  }

  getById(collection: string, id: string) {
    const list = this.data[collection] || [];
    return list.find((item: any) => item.id === id);
  }
}
