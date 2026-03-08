import { Injectable } from '@nestjs/common';
import { UserRepository } from '@fortpulse/database';

@Injectable()
export class AuthService {
  constructor(private readonly userRepository: UserRepository) {}
}
