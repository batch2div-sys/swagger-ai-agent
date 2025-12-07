/**
 * EnvironmentRepositoryMemory Tests
 */

import { EnvironmentRepositoryMemory } from '../../../infrastructure/repositories/memory/EnvironmentRepositoryMemory';
import type { EnvironmentConfig } from '../../../domain/models/EnvironmentConfig';

describe('EnvironmentRepositoryMemory', () => {
  let repo: EnvironmentRepositoryMemory;
  let testEnv: EnvironmentConfig;

  beforeEach(() => {
    repo = new EnvironmentRepositoryMemory();
    testEnv = {
      id: 'env-dev',
      name: 'development',
      baseUrl: 'http://localhost:3000',
      headers: { 'X-API-Key': 'dev-key' },
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  });

  describe('create', () => {
    it('should create an environment', async () => {
      const result = await repo.create(testEnv);
      expect(result.id).toBe('env-dev');
      expect(result.name).toBe('development');
    });

    it('should set first environment as default', async () => {
      await repo.create(testEnv);
      const defaultEnv = await repo.getDefault();
      expect(defaultEnv?.id).toBe('env-dev');
    });
  });

  describe('findById', () => {
    it('should find an environment by id', async () => {
      await repo.create(testEnv);
      const result = await repo.findById('env-dev');
      expect(result).toEqual(testEnv);
    });

    it('should return null if not found', async () => {
      const result = await repo.findById('nonexistent');
      expect(result).toBeNull();
    });
  });

  describe('findByName', () => {
    it('should find an environment by name', async () => {
      await repo.create(testEnv);
      const result = await repo.findByName('development');
      expect(result?.id).toBe('env-dev');
    });

    it('should return null if not found', async () => {
      const result = await repo.findByName('nonexistent');
      expect(result).toBeNull();
    });
  });

  describe('findAll', () => {
    it('should return all environments', async () => {
      await repo.create(testEnv);
      await repo.create({
        ...testEnv,
        id: 'env-prod',
        name: 'production',
      });
      const results = await repo.findAll();
      expect(results.length).toBe(2);
    });
  });

  describe('update', () => {
    it('should update an environment', async () => {
      await repo.create(testEnv);
      const updated = await repo.update('env-dev', {
        name: 'dev-updated',
      });
      expect(updated.name).toBe('dev-updated');
    });

    it('should throw if environment not found', async () => {
      await expect(repo.update('nonexistent', {})).rejects.toThrow();
    });
  });

  describe('delete', () => {
    it('should delete an environment', async () => {
      await repo.create(testEnv);
      await repo.delete('env-dev');
      const result = await repo.findById('env-dev');
      expect(result).toBeNull();
    });
  });

  describe('exists', () => {
    it('should return true if environment exists', async () => {
      await repo.create(testEnv);
      const result = await repo.exists('env-dev');
      expect(result).toBe(true);
    });

    it('should return false if environment does not exist', async () => {
      const result = await repo.exists('nonexistent');
      expect(result).toBe(false);
    });
  });

  describe('count', () => {
    it('should return the count of environments', async () => {
      await repo.create(testEnv);
      await repo.create({
        ...testEnv,
        id: 'env-prod',
      });
      const count = await repo.count();
      expect(count).toBe(2);
    });
  });

  describe('getDefault', () => {
    it('should return the default environment', async () => {
      await repo.create(testEnv);
      const result = await repo.getDefault();
      expect(result?.id).toBe('env-dev');
    });

    it('should return null if no default is set', async () => {
      const result = await repo.getDefault();
      expect(result).toBeNull();
    });
  });

  describe('setDefault', () => {
    it('should set the default environment', async () => {
      await repo.create(testEnv);
      await repo.create({
        ...testEnv,
        id: 'env-prod',
      });
      await repo.setDefault('env-prod');
      const result = await repo.getDefault();
      expect(result?.id).toBe('env-prod');
    });

    it('should throw if environment not found', async () => {
      await expect(repo.setDefault('nonexistent')).rejects.toThrow();
    });
  });
});
