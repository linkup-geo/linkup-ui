import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, TextField } from "@mui/material";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { type RegisterFormData, registerSchema } from "@/schemas/authSchemas";

import PasswordField from "./PasswordInput";

type RegisterFormProps = {
  onSubmit: (data: RegisterFormData) => void;
  isPending: boolean;
};

export default function RegisterForm({
  onSubmit,
  isPending,
}: RegisterFormProps) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      displayName: "",
      password: "",
      confirmPassword: "",
    },
  });

  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Email"
            fullWidth
            margin="normal"
            error={!!errors.email}
            helperText={errors.email?.message ?? ""}
          />
        )}
      />

      <Controller
        name="displayName"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Display Name"
            fullWidth
            margin="normal"
            error={!!errors.displayName}
            helperText={errors.displayName?.message ?? ""}
          />
        )}
      />

      <PasswordField
        name="password"
        control={control}
        label="Password"
        error={errors.password}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
      />

      <PasswordField
        name="confirmPassword"
        control={control}
        label="Confirm Password"
        error={errors.confirmPassword}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        loading={isPending}
        sx={{ mt: 2, py: 1.2, borderRadius: 2 }}
      >
        Create account
      </Button>
    </Box>
  );
}
