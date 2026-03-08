import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { User } from './user.entity';

@Entity('user_devices')
export class UserDevice extends BaseEntity {
  @Column({ type: 'uuid' })
  user_id!: string;

  @ManyToOne(() => User, (user) => user.devices, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @Column({ type: 'varchar', length: 255, unique: true })
  device_id!: string;

  /** e.g. "google" */
  @Column({ type: 'varchar', length: 100, nullable: true })
  brand!: string;

  /** Year the device hardware was released, e.g. 2014 */
  @Column({ type: 'int', nullable: true })
  device_year_class!: number;

  /** e.g. "Google" */
  @Column({ type: 'varchar', length: 100, nullable: true })
  manufacturer!: string;

  /** Platform-specific model identifier — may be null */
  @Column({ type: 'varchar', length: 100, nullable: true })
  model_id!: string | null;

  /** Human-readable model name, e.g. "sdk_gphone64_arm64" */
  @Column({ type: 'varchar', length: 255, nullable: true })
  model_name!: string;

  /** OS platform name, e.g. "Android" | "iOS" */
  @Column({ type: 'varchar', length: 50, nullable: true })
  os_name!: string;

  /** OS version string, e.g. "16" */
  @Column({ type: 'varchar', length: 50, nullable: true })
  os_version!: string;

  /** Whether this device is currently trusted/active */
  @Column({ default: true })
  is_active!: boolean;

  /** Last time this device was seen / used for a login */
  @Column({ type: 'timestamp with time zone', nullable: true })
  last_seen_at!: Date | null;
}
