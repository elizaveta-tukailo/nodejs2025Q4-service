import { Injectable, NotFoundException } from '@nestjs/common';
import { ERROR_MESSAGE } from 'src/helpers/constant';
import { v4 as uuidv4 } from 'uuid';

interface DataRecord {
  id?: string;
}

@Injectable()
export class DataService<T extends DataRecord> {
  private records: { [id: string]: T } = {};

  create(record: Partial<T>) {
    const id = uuidv4();
    const newRecord = { id, ...record } as T;
    this.records[id] = newRecord;
    return this.plainToInstance(newRecord);
  }

  findAll() {
    return Object.values(this.records).map((record) =>
      this.plainToInstance(record),
    );
  }

  findOne(id: string, checkExists = true) {
    const record = this.getRecord(id, checkExists);
    return this.plainToInstance(record);
  }

  update(id: string, record: Partial<T>) {
    const recordForUpdate = this.getRecord(id);
    const updatedRecord = { ...recordForUpdate, ...record };
    this.records[id] = updatedRecord;
    return this.plainToInstance(updatedRecord);
  }

  remove(id: string) {
    const recordForUpdate = this.getRecord(id);
    if (recordForUpdate) {
      delete this.records[id];
    }
  }

  getRecord(id: string, checkExists = true) {
    const record = this.records[id];
    if (!record && checkExists) {
      throw new NotFoundException(`${ERROR_MESSAGE.INVALID_ID} ${id}`);
    }
    return record;
  }

  protected plainToInstance(record: T): T {
    return record;
  }
}
