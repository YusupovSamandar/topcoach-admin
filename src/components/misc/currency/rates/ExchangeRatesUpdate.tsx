import { Card, CardContent, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Button,
  NumberInput,
  required,
  SimpleForm,
  TextInput,
  Title,
  Toolbar,
  useNotify,
  useRedirect,
} from "react-admin";
import { ApiClient } from "../../../../api/client";

// Define the type for the form data (matches DTO)
interface SetManualRateDto {
  targetCurrencyCode: string;
  newRate: number;
}

// Custom Toolbar without the default Delete button
const CustomToolbar = (props: any) => (
  <Toolbar {...props}>
    {/* SaveButton might still depend on context, test it.
            If it fails, replace with:
            */}
    {/* <SaveButton /> */}
    <Button
      type="submit"
      variant="contained"
      color="primary"
      disabled={props.saving}
      label="Save"
    />
  </Toolbar>
);

export const ExchangeRateUpdate = () => {
  const notify = useNotify();
  const redirect = useRedirect();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (variables: any) =>
      ApiClient.admin.updateExchangeRate(variables?.data),
    onSuccess: () => {
      notify("Exchange rate updated successfully!", { type: "success" });
      redirect("/currencies");
      queryClient.invalidateQueries({
        queryKey: ["exchange-rates", "all-usd"],
      });
    },
    onError: (error: any) => {
      notify(`Error updating rate: ${error.message || "Unknown error"}`, {
        type: "error",
      });
    },
  });

  const handleSave = async (values: SetManualRateDto) => {
    const dataToSend = {
      ...values,
      targetCurrencyCode: values.targetCurrencyCode.toUpperCase(),
    };

    mutate({ data: dataToSend });
  };

  return (
    // Using <Create redirect="show"> component for structure, title, and actions, even though we aren't creating a standard resource
    <Card sx={{ marginTop: 2 }}>
      {/* Use React Admin's Title component for consistency */}
      <Title title="Update Exchange Rate (USD Base)" />
      <CardContent>
        {/* SimpleForm onSubmit handles data collection and calls our handleSave */}
        <SimpleForm
          onSubmit={handleSave as any}
          toolbar={<CustomToolbar saving={isPending} />} // Pass the toolbar
        >
          <Typography variant="body1" gutterBottom>
            Enter the target currency code and the new rate relative to 1 USD.
          </Typography>
          <TextInput
            source="targetCurrencyCode"
            label="Target Currency Code (e.g., UZS)"
            validate={[required()]}
            helperText="Must be a 3-letter code (e.g., UZS, EUR)"
            disabled={isPending} // Disable inputs while saving
          />
          <NumberInput
            source="newRate"
            label="New Rate (1 USD = ?)"
            validate={[required()]}
            helperText="Enter the positive exchange rate value"
            disabled={isPending} // Disable inputs while saving
          />
        </SimpleForm>
      </CardContent>
    </Card>
  );
};
