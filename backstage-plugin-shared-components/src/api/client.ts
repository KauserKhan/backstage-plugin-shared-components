import axios, { AxiosInstance } from 'axios';
import {
  Component,
  ComponentMetrics,
  DependencyGraph,
  ApiResponse,
} from '../types';

const API_BASE = '/api/shared-components';

class ComponentsApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string = API_BASE) {
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * List all shared components
   */
  async listComponents(): Promise<Component[]> {
    try {
      const response = await this.client.get<ApiResponse<Component[]>>('');
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error('Failed to fetch components');
    } catch (error) {
      console.error('Error listing components:', error);
      throw error;
    }
  }

  /**
   * Get single component details
   */
  async getComponent(id: string): Promise<Component> {
    try {
      const response = await this.client.get<ApiResponse<Component>>(`/${id}`);
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error(`Failed to fetch component ${id}`);
    } catch (error) {
      console.error(`Error fetching component ${id}:`, error);
      throw error;
    }
  }

  /**
   * Track component adoption by team
   */
  async trackAdoption(
    componentId: string,
    teamId: string
  ): Promise<{ success: boolean }> {
    try {
      const response = await this.client.post(`/${componentId}/adopt`, {
        team_id: teamId,
        adopted_at: new Date().toISOString(),
      });
      return { success: response.data.success };
    } catch (error) {
      console.error('Error tracking adoption:', error);
      throw error;
    }
  }

  /**
   * Get adoption metrics
   */
  async getMetrics(): Promise<ComponentMetrics> {
    try {
      const response = await this.client.get<ApiResponse<ComponentMetrics>>(
        '/metrics'
      );
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error('Failed to fetch metrics');
    } catch (error) {
      console.error('Error fetching metrics:', error);
      throw error;
    }
  }

  /**
   * Get component dependency graph
   */
  async getDependencyGraph(): Promise<DependencyGraph> {
    try {
      const response = await this.client.get<ApiResponse<DependencyGraph>>(
        '/graph'
      );
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      throw new Error('Failed to fetch dependency graph');
    } catch (error) {
      console.error('Error fetching dependency graph:', error);
      throw error;
    }
  }

  /**
   * Search components by name or description
   */
  async searchComponents(query: string): Promise<Component[]> {
    try {
      const response = await this.client.get<ApiResponse<Component[]>>(
        `/search?q=${encodeURIComponent(query)}`
      );
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (error) {
      console.error('Error searching components:', error);
      return [];
    }
  }
}

export const componentsApi = new ComponentsApiClient();
