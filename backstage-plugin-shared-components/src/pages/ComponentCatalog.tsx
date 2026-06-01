import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Grid,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Chip,
  Alert,
  Typography,
  InputAdornment,
  makeStyles,
} from '@material-ui/core';
import SearchIcon from '@material-ui/icons/Search';
import { MetricsCard } from '../components/MetricsCard';
import { Component, ComponentMetrics } from '../types';
import { componentsApi } from '../api/client';

const useStyles = makeStyles(theme => ({
  root: {
    padding: theme.spacing(3),
  },
  header: {
    marginBottom: theme.spacing(4),
  },
  title: {
    marginBottom: theme.spacing(1),
    fontWeight: 600,
  },
  subtitle: {
    color: theme.palette.text.secondary,
  },
  metricsGrid: {
    marginBottom: theme.spacing(4),
  },
  searchBox: {
    marginBottom: theme.spacing(3),
  },
  tableContainer: {
    marginTop: theme.spacing(3),
  },
  statusChip: {
    fontWeight: 500,
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '400px',
  },
  footer: {
    marginTop: theme.spacing(4),
    padding: theme.spacing(2),
    backgroundColor: '#e3f2fd',
    borderRadius: theme.spacing(1),
  },
}));

export const ComponentCatalogPage: React.FC = () => {
  const classes = useStyles();
  const [components, setComponents] = useState<Component[]>([]);
  const [filteredComponents, setFilteredComponents] = useState<Component[]>([]);
  const [metrics, setMetrics] = useState<ComponentMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [componentsData, metricsData] = await Promise.all([
          componentsApi.listComponents(),
          componentsApi.getMetrics(),
        ]);
        setComponents(componentsData);
        setFilteredComponents(componentsData);
        setMetrics(metricsData);
        setError(null);
      } catch (err) {
        setError('Failed to load component catalog. Please try again later.');
        console.error('Error loading catalog:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handle search
  const handleSearch = async (query: string) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setFilteredComponents(components);
      return;
    }

    try {
      const results = await componentsApi.searchComponents(query);
      setFilteredComponents(results);
    } catch (err) {
      console.error('Search error:', err);
      setFilteredComponents([]);
    }
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'primary';
      case 'deprecated':
        return 'default';
      case 'beta':
        return 'secondary';
      default:
        return 'default';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" className={classes.root}>
        <Box className={classes.loading}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className={classes.root}>
      {/* Header */}
      <Box className={classes.header}>
        <Typography variant="h3" className={classes.title}>
          Shared Components Catalog
        </Typography>
        <Typography variant="body1" className={classes.subtitle}>
          Discover and adopt shared platform components across your team
        </Typography>
      </Box>

      {/* Error Alert */}
      {error && <Alert severity="error" style={{ marginBottom: 24 }}>{error}</Alert>}

      {/* Metrics Dashboard */}
      {metrics && (
        <Grid container spacing={3} className={classes.metricsGrid}>
          <Grid item xs={12} sm={6} md={3}>
            <MetricsCard label="Total Components" value={metrics.total} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricsCard label="Adopted" value={metrics.adopted} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricsCard label="Avg Adoption Rate" value={metrics.avgAdoptionRate} unit="%" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricsCard label="Onboarding Saved" value={metrics.onboardingTimeSaved} unit="weeks" />
          </Grid>
        </Grid>
      )}

      {/* Search Box */}
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search components by name or description..."
        className={classes.searchBox}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
        value={searchQuery}
        onChange={e => handleSearch(e.target.value)}
      />

      {/* Components Table */}
      <TableContainer component={Paper} className={classes.tableContainer}>
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: '#f5f5f5' }}>
              <TableCell><strong>Component Name</strong></TableCell>
              <TableCell><strong>Description</strong></TableCell>
              <TableCell align="right"><strong>Adoption %</strong></TableCell>
              <TableCell align="right"><strong>Teams Using</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Version</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredComponents.length > 0 ? (
              filteredComponents.map(component => (
                <TableRow key={component.id} hover>
                  <TableCell><strong>{component.name}</strong></TableCell>
                  <TableCell>{component.description}</TableCell>
                  <TableCell align="right"><strong>{component.adoption_rate}%</strong></TableCell>
                  <TableCell align="right">{component.teams_using}</TableCell>
                  <TableCell>
                    <Chip
                      label={component.status}
                      size="small"
                      color={getStatusColor(component.status) as any}
                      className={classes.statusChip}
                    />
                  </TableCell>
                  <TableCell>{component.version}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center" style={{ padding: 32 }}>
                  <Typography color="textSecondary">
                    {searchQuery 
                      ? 'No components found matching your search' 
                      : 'No components available'}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Footer Message */}
      <Box className={classes.footer}>
        <Typography variant="body2" color="primary">
          💡 Ready to adopt a component? Click on any component for integration guides and copy-paste templates.
        </Typography>
      </Box>
    </Container>
  );
};
