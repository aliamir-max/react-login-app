import TextField from "@mui/material/TextField";

function FormInput({
  type,
  name,
  label,
  register,
  error,
}) {
  return (
    <TextField
      {...register(name)}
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