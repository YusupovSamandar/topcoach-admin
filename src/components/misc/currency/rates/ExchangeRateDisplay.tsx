import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { ApiClient } from "../../../../api/client";

export const ExchangeRatesDisplay = () => {
  const navigate = useNavigate();
  // const notify = useNotify();
  const { data, isLoading, error } = useQuery({
    queryKey: ["exchange-rates", "all-usd"],
    queryFn: ApiClient.payments.getAllUsdRates,
  });
  console.log("data", data);
  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" p={2}>
        <CircularProgress size={24} />
        <Typography variant="body2" sx={{ ml: 1 }}>
          Loading exchange rates...
        </Typography>
      </Box>
    );
  }

  if (error) {
    // Notify the user about the error, but don't necessarily block the UI
    // You might have already seen a global error notification from React Admin
    console.error("Error fetching exchange rates:", error);
    return (
      <Alert severity="warning" sx={{ my: 2 }}>
        Could not load exchange rates.
      </Alert>
    );
  }

  if (
    !data?.data ||
    !data.data?.rates ||
    Object.keys(data?.data.rates).length === 0
  ) {
    return (
      <Alert severity="info" sx={{ my: 2 }}>
        No exchange rate data available.
      </Alert>
    );
  }

  const handleUpdateClick = () => {
    navigate("/exchange-rates/update");
  };

  // Find the latest update timestamp among all rates
  const latestUpdate = Object.values(data?.data.rates).reduce(
    (latest, current) => {
      return new Date(current.updatedAt) > new Date(latest)
        ? current.updatedAt
        : latest;
    },
    new Date(0).toISOString(),
  ); // Initialize with epoch 0

  return (
    <Card sx={{ my: 2 }}>
      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h6" component="div">
            Current Exchange Rates (Base: {data?.data.base})
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={handleUpdateClick}
            size="small"
          >
            Update Rates
          </Button>
        </Box>
        <Typography variant="caption" display="block" gutterBottom>
          Last updated around: {new Date(latestUpdate).toLocaleString()}
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={2}>
          {Object.entries(data?.data.rates).map(([currency, rateData]) => (
            <Box
              key={currency}
              p={1}
              border={1}
              borderColor="divider"
              borderRadius={1}
            >
              <Typography variant="body1" fontWeight="bold">
                {currency}:
              </Typography>
              <Typography variant="body2">
                {rateData.rate.toFixed(4)}
              </Typography>{" "}
              {/* Adjust formatting as needed */}
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};
