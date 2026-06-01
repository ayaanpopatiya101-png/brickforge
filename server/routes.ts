import type { Express } from 'express';
import type { Server } from 'http';
import { storage } from './storage';
import { insertBuildSchema } from '@shared/schema';

export function registerRoutes(httpServer: Server, app: Express): void {
  // Get all saved builds
  app.get('/api/builds', (_req, res) => {
    try {
      const allBuilds = storage.getBuilds();
      res.json(allBuilds);
    } catch (e) {
      res.status(500).json({ error: 'Failed to get builds' });
    }
  });

  // Save a build
  app.post('/api/builds', (req, res) => {
    try {
      const parsed = insertBuildSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: 'Invalid build data', details: parsed.error });
      }
      const build = storage.createBuild(parsed.data);
      res.json(build);
    } catch (e) {
      res.status(500).json({ error: 'Failed to save build' });
    }
  });

  // Get a single build
  app.get('/api/builds/:id', (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const build = storage.getBuild(id);
      if (!build) return res.status(404).json({ error: 'Build not found' });
      res.json(build);
    } catch (e) {
      res.status(500).json({ error: 'Failed to get build' });
    }
  });

  // Delete a build
  app.delete('/api/builds/:id', (req, res) => {
    try {
      const id = parseInt(req.params.id);
      storage.deleteBuild(id);
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ error: 'Failed to delete build' });
    }
  });
}
