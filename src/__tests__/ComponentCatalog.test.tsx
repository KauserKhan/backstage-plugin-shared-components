import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ComponentCatalogPage } from '../pages/ComponentCatalog';

// Mock the API client
jest.mock('../api/client', () => ({
  componentsApi: {
    listComponents: jest.fn(),
    getMetrics: jest.fn(),
  },
}));

import { componentsApi } from '../api/client';

const mockComponentsApi = componentsApi as jest.Mocked<typeof componentsApi>;

describe('ComponentCatalogPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render component catalog with header', async () => {
    mockComponentsApi.listComponents.mockResolvedValue([]);
    mockComponentsApi.getMetrics.mockResolvedValue({
      total: 5,
      adopted: 4,
      avgAdoptionRate: 88,
      totalTeams: 8,
      onboardingTimeSaved: 6,
    });

    render(<ComponentCatalogPage />);

    await waitFor(() => {
      expect(screen.getByText('Shared Components Catalog')).toBeInTheDocument();
      expect(screen.getByText(/Discover and adopt shared platform components/i)).toBeInTheDocument();
    });
  });

  it('should display metrics dashboard', async () => {
    mockComponentsApi.listComponents.mockResolvedValue([]);
    mockComponentsApi.getMetrics.mockResolvedValue({
      total: 5,
      adopted: 4,
      avgAdoptionRate: 88,
      totalTeams: 8,
      onboardingTimeSaved: 6,
    });

    render(<ComponentCatalogPage />);

    await waitFor(() => {
      expect(screen.getByText('Total Components')).toBeInTheDocument();
      expect(screen.getByText('5')).toBeInTheDocument();
      expect(screen.getByText('Adopted')).toBeInTheDocument();
      expect(screen.getByText('4')).toBeInTheDocument();
      expect(screen.getByText('Avg Adoption Rate')).toBeInTheDocument();
      expect(screen.getByText('88')).toBeInTheDocument();
      expect(screen.getByText('Onboarding Saved')).toBeInTheDocument();
      expect(screen.getByText('6')).toBeInTheDocument();
    });
  });

  it('should render components table with data', async () => {
    mockComponentsApi.listComponents.mockResolvedValue([
      {
        id: '1',
        name: 'Material UI Library',
        description: 'Shared component library with Material UI components',
        version: '1.5.0',
        adoption_rate: 95,
        teams_using: 8,
        status: 'active',
        created_at: '2025-01-01T00:00:00Z',
        updated_at: '2025-06-01T00:00:00Z',
      },
    ]);
    mockComponentsApi.getMetrics.mockResolvedValue({
      total: 1,
      adopted: 1,
      avgAdoptionRate: 95,
      totalTeams: 8,
      onboardingTimeSaved: 6,
    });

    render(<ComponentCatalogPage />);

    await waitFor(() => {
      expect(screen.getByText('Material UI Library')).toBeInTheDocument();
      expect(screen.getByText('Shared component library with Material UI components')).toBeInTheDocument();
      expect(screen.getByText('95%')).toBeInTheDocument();
      expect(screen.getByText('8')).toBeInTheDocument();
    });
  });

  it('should handle API errors gracefully', async () => {
    mockComponentsApi.listComponents.mockRejectedValue(new Error('API Error'));
    mockComponentsApi.getMetrics.mockRejectedValue(new Error('API Error'));

    render(<ComponentCatalogPage />);

    await waitFor(() => {
      expect(screen.getByText(/Failed to load component catalog/i)).toBeInTheDocument();
    });
  });

  it('should display empty state when no components', async () => {
    mockComponentsApi.listComponents.mockResolvedValue([]);
    mockComponentsApi.getMetrics.mockResolvedValue({
      total: 0,
      adopted: 0,
      avgAdoptionRate: 0,
      totalTeams: 0,
      onboardingTimeSaved: 0,
    });

    render(<ComponentCatalogPage />);

    await waitFor(() => {
      expect(screen.getByText('No components available')).toBeInTheDocument();
    });
  });
});
