import React from 'react';
import { Card, CardContent, Typography, Box, makeStyles } from '@material-ui/core';

const useStyles = makeStyles(theme => ({
  card: {
    textAlign: 'center',
    height: '100%',
    transition: 'transform 0.2s',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: theme.shadows[8],
    },
  },
  content: {
    padding: theme.spacing(2),
  },
  label: {
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(1),
    fontWeight: 500,
  },
  value: {
    color: theme.palette.primary.main,
    fontWeight: 600,
  },
}));

interface MetricsCardProps {
  label: string;
  value: string | number;
  unit?: string;
}

export const MetricsCard: React.FC<MetricsCardProps> = ({
  label,
  value,
  unit,
}) => {
  const classes = useStyles();

  return (
    <Card className={classes.card}>
      <CardContent className={classes.content}>
        <Typography variant="body2" className={classes.label}>
          {label}
        </Typography>
        <Box display="flex" alignItems="baseline" justifyContent="center">
          <Typography variant="h4" className={classes.value}>
            {value}
          </Typography>
          {unit && (
            <Typography variant="body2" style={{ marginLeft: 4 }}>
              {unit}
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};
