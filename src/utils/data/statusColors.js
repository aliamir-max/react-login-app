const statusColor = (status) => {
  if (status === "Late") {
    return {
      bg: "error.light",
      color: "error.main",
    };
  }

  return {
    bg: "success.light",
    color: "success.main",
  };
};

export default statusColor;