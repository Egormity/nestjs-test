import crypto from 'crypto';
import { HttpException, Injectable } from '@nestjs/common';
import { Episode } from 'src/modules/episodes/episodes.types';
import { CreateEpisodeDto } from 'src/modules/episodes/episodes.dtos';

@Injectable()
export class EpisodesService {
  private readonly episodes: Episode[] = [
    { id: '1', name: 'episode 1', isFeatured: true, publishedAt: new Date() },
    { id: '2', name: 'episode 2', isFeatured: false, publishedAt: new Date() },
  ];

  async findAll(sort: 'asc' | 'desc' = 'asc') {
    return Promise.resolve(
      this.episodes.toSorted((a, b) =>
        sort === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name),
      ),
    );
  }

  async findFeatured() {
    return Promise.resolve(this.episodes.filter((e) => e.isFeatured));
  }

  async findOne(id: string) {
    const episode = await Promise.resolve(
      this.episodes.find((e) => e.id === id),
    );
    if (!episode) throw new HttpException('Episode not found', 404);
    return episode;
  }

  async createOne(dto: CreateEpisodeDto) {
    const data = { ...dto, id: crypto.randomUUID() };
    this.episodes.push(data);
    return Promise.resolve(dto);
  }
}
