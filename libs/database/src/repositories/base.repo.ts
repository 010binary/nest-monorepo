import { DataSource, ObjectLiteral, ObjectType, Repository } from 'typeorm';

export abstract class BaseRepository<T extends ObjectLiteral> extends Repository<T> {
  constructor(entity: ObjectType<T>, dataSource: DataSource) {
    super(entity, dataSource.createEntityManager());
  }
}
