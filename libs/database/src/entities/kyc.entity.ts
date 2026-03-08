import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { User } from './user.entity';

@Entity('user_kyc')
export class UserKyc extends BaseEntity {
  @Column({ unique: true, type: 'uuid' })
  user_id!: string;

  @OneToOne(() => User, (user) => user.kyc, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  // ─── NIN ─────────────────────────────────────────────────────────

  /** National Identification Number */
  @Column({ type: 'varchar', length: 11, nullable: true })
  nin!: string | null;

  /** Whether the NIN has been successfully verified */
  @Column({ type: 'boolean', default: false })
  nin_verified!: boolean;

  /**
   * Raw response payload from the NIN verification provider.
   * Stored as JSONB for flexible querying.
   */
  @Column({ type: 'jsonb', nullable: true })
  nin_verification_data!: Record<string, any> | null;

  /** URL to the NIN slip / ID image */
  @Column({ type: 'text', nullable: true })
  nin_image_url!: string | null;

  // ─── BVN ─────────────────────────────────────────────────────────

  /** Bank Verification Number */
  @Column({ type: 'varchar', length: 11, nullable: true })
  bvn!: string | null;

  /** Whether the BVN has been successfully verified */
  @Column({ type: 'boolean', default: false })
  bvn_verified!: boolean;

  /**
   * Raw response payload from the BVN verification provider.
   * Stored as JSONB for flexible querying.
   */
  @Column({ type: 'jsonb', nullable: true })
  bvn_verification_data!: Record<string, any> | null;

  // ─── Helper Methods ───────────────────────────────────────────────

  /** Returns true only when both NIN and BVN are verified */
  isFullyVerified(): boolean {
    return this.nin_verified && this.bvn_verified;
  }
}
