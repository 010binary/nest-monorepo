import { Column, Entity, OneToMany, OneToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Profile } from './profile.entity';
import { UserDevice } from './device.entity';
import { UserKyc } from './kyc.entity';

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 255 })
  password!: string;

  @Column({ type: 'text', nullable: true })
  refresh_token!: string;

  @Column({ type: 'text', nullable: true })
  reset_token?: string;

  @Column({ type: 'timestamp with time zone', nullable: true })
  reset_token_expires?: Date;

  // Lazy relation — access via `await user.profile`
  // When queried with relations: ['profile'], user.profile.first_name works directly
  // cascade: ['remove'] ensures profile row is deleted when user is deleted
  @OneToOne(() => Profile, (profile) => profile.user, {
    lazy: true,
    cascade: ['insert', 'update', 'remove'],
    eager: false,
  })
  profile!: Promise<Profile> | Profile;

  // cascade: ['remove'] ensures all device rows are deleted when user is deleted
  @OneToMany(() => UserDevice, (device) => device.user, {
    lazy: true,
    cascade: ['insert', 'update', 'remove'],
  })
  devices!: Promise<UserDevice[]> | UserDevice[];

  // cascade: ['remove'] ensures KYC record is deleted when a user is deleted
  @OneToOne(() => UserKyc, (kyc) => kyc.user, {
    lazy: true,
    cascade: ['insert', 'update', 'remove'],
    eager: false,
  })
  kyc!: Promise<UserKyc> | UserKyc;

  isActive(): boolean {
    const profile = this.profile as Profile;
    if (!profile || profile instanceof Promise) {
      throw new Error('Profile must be eagerly loaded to call isActive()');
    }
    return profile.is_active;
  }

  getFullName(): string {
    const profile = this.profile as Profile;
    if (!profile || profile instanceof Promise) {
      throw new Error('Profile must be eagerly loaded to call getFullName()');
    }
    return `${profile.first_name} ${profile.last_name}`.trim();
  }

  /**
   * Async version — works whether the profile is lazy or eagerly loaded.
   */
  async getFullNameAsync(): Promise<string> {
    const profile = await Promise.resolve(this.profile);
    if (!profile) throw new Error('User has no associated profile');
    return `${profile.first_name} ${profile.last_name}`.trim();
  }
}
