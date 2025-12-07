/**
 * SpecRepositoryMemory Tests
 */

import { SpecRepositoryMemory } from '../../../infrastructure/repositories/memory/SpecRepositoryMemory';
import type { NormalizedSpec } from '../../../domain/models/NormalizedSpec';

describe('SpecRepositoryMemory', () => {
  let repo: SpecRepositoryMemory;
  let testSpec: NormalizedSpec;

  beforeEach(() => {
    repo = new SpecRepositoryMemory();
    testSpec = {
      id: 'spec-1',
      title: 'Test API',
      version: '1.0.0',
      servers: [{ url: 'http://localhost:3000' }],
      operations: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  });

  describe('create', () => {
    it('should create a specification', async () => {
      const result = await repo.create(testSpec);
      expect(result.id).toBe('spec-1');
      expect(result.title).toBe('Test API');
    });
  });

  describe('findById', () => {
    it('should find a specification by id', async () => {
      await repo.create(testSpec);
      const result = await repo.findById('spec-1');
      expect(result).toEqual(testSpec);
    });

    it('should return null if not found', async () => {
      const result = await repo.findById('nonexistent');
      expect(result).toBeNull();
    });
  });

  describe('findByName', () => {
    it('should find a specification by name', async () => {
      await repo.create(testSpec);
      const result = await repo.findByName('Test API');
      expect(result?.id).toBe('spec-1');
    });

    it('should return null if not found', async () => {
      const result = await repo.findByName('Nonexistent');
      expect(result).toBeNull();
    });
  });

  describe('findAll', () => {
    it('should return all specifications', async () => {
      await repo.create(testSpec);
      await repo.create({
        ...testSpec,
        id: 'spec-2',
        title: 'Another API',
      });
      const results = await repo.findAll();
      expect(results.length).toBe(2);
    });

    it('should return empty array if no specs exist', async () => {
      const results = await repo.findAll();
      expect(results.length).toBe(0);
    });
  });

  describe('update', () => {
    it('should update a specification', async () => {
      await repo.create(testSpec);
      const updated = await repo.update('spec-1', {
        title: 'Updated API',
      });
      expect(updated.title).toBe('Updated API');
    });

    it('should throw if spec not found', async () => {
      await expect(repo.update('nonexistent', {})).rejects.toThrow();
    });
  });

  describe('delete', () => {
    it('should delete a specification', async () => {
      await repo.create(testSpec);
      await repo.delete('spec-1');
      const result = await repo.findById('spec-1');
      expect(result).toBeNull();
    });
  });

  describe('exists', () => {
    it('should return true if spec exists', async () => {
      await repo.create(testSpec);
      const result = await repo.exists('spec-1');
      expect(result).toBe(true);
    });

    it('should return false if spec does not exist', async () => {
      const result = await repo.exists('nonexistent');
      expect(result).toBe(false);
    });
  });

  describe('count', () => {
    it('should return the count of specifications', async () => {
      await repo.create(testSpec);
      await repo.create({
        ...testSpec,
        id: 'spec-2',
      });
      const count = await repo.count();
      expect(count).toBe(2);
    });
  });
});
