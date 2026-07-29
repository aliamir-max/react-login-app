import TextField from "@mui/material/TextField";

function FormInput({
  type,
  name,
  label,
  register,
  required,
  validation,
  error,
}) {
  return (
    <TextField
    {...register(name, {
      required: `${label} is required`,
  
      ...(name === "password" && {
        minLength: {
          value: 8,
          message: "Password must be at least 8 characters",
        },
        pattern: {
          value: /^(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/,
          message:
            "Password must contain at least one number and one special character",
        },
      }),
  
      ...validation,
    })}
    type={type}
    label={label}
    variant="outlined"
    fullWidth
    margin="dense"
    error={!!error}
    helperText={error?.message}
  />
  );
}

export default FormInput;