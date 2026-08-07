  import React from "react";
  import statusColor from "../utils/data/statusColors";
  import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Avatar,
    Box,
    Typography,
    Chip,
  } from "@mui/material";

  export default function DataTable({
    title,
    data,
    columns,
    paperSx,
    headerBoxSx,
    headerRowSx,
    avatarBoxSx,
    avatarSx,
    chipSx,
  }) {
    return (
      <Paper elevation={2} sx={paperSx}>
        <Box sx={headerBoxSx}>
        <Typography variant="h6">
                    {title}
          </Typography>
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={headerRowSx}>
                {columns.map((column) => (
                  <TableCell key={column.field}>
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {data.map((row) => {
                const { bg, color } = statusColor(row.status);

                return (
                  <TableRow key={row.name} hover>
                    {columns.map((column) => {
                      if (column.field === "name") {
                        return (
                          <TableCell key={column.field}>
                            <Box sx={avatarBoxSx}>
                              <Avatar sx={avatarSx}>
                                {row.name.charAt(0)}
                              </Avatar>

                              <Box>
                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                >
                                  {row.name}
                                </Typography>

                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {row.role}
                                </Typography>
                              </Box>
                            </Box>
                          </TableCell>
                        );
                      }

                      if (column.field === "status") {
                        return (
                          <TableCell key={column.field}>
                            <Chip
                              label={row.status}
                              size="small"
                              sx={chipSx(bg, color)}
                            />
                          </TableCell>
                        );
                      }

                      return (
                        <TableCell key={column.field}>
                          {row[column.field]}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    );
  }