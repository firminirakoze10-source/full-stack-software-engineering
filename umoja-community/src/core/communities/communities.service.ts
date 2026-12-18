import { Injectable, NotFoundException } from '@nestjs/common';
import type { Community } from './communities.interface.js';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(name?: string): Community[] {
    if (name) {
      return this.communities.filter((community) =>
        community.name.toLowerCase().includes(name.toLowerCase()),
      );
    }

    return this.communities;
  }

  findOne(id: string): Community {
    const community = this.communities.find(
      (community) => community.id === id,
    );

    if (!community) {
      throw new NotFoundException(`Community with ID ${id} not found`);
    }

    return community;
  }

  create(communityData: Omit<Community, 'id' | 'createdAt'>): Community {
    const community: Community = {
      id: crypto.randomUUID(),
      ...communityData,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}