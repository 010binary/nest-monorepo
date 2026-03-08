import { BaseEntity } from './base.entity';
import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne } from 'typeorm';
import { User } from './user.entity';

@Entity('user_profile')
export class Profile extends BaseEntity {
  @Column({ unique: true, type: 'uuid' })
  user_id!: string;

  @OneToOne(() => User, (user) => user.profile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @Column({ type: 'varchar', length: 255 })
  first_name!: string;

  @Column({ type: 'varchar', length: 255 })
  last_name!: string;

  @Column({ type: 'text', nullable: true })
  picture!: string;

  @Column({ default: true })
  is_active!: boolean;

  @CreateDateColumn({ type: 'timestamp with time zone' })
  last_login!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  code!: string;
}
