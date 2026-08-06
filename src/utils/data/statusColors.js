const statusColor = (status) => {
    return status === "Late"
      ? { bg: "#fdecea", color: "#d32f2f" }
      : { bg: "#e8f5e9", color: "#2e7d32" };
  };
  
  export default statusColor;