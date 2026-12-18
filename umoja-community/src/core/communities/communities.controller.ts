import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';
import type { Community } from './communities.interface.js';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  findAll(@Query('name') name?: string): Community[] {
    return this.communitiesService.findAll(name);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Community {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(
    @Body() communityData: Omit<Community, 'id' | 'createdAt'>,
  ): Community {
    return this.communitiesService.create(communityData);
  }
}