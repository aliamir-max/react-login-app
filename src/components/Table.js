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
  paperSx,
  headerBoxSx,
  headerRowSx,
  avatarBoxSx,
  avatarSx,
  chipSx,
}) {    return (
<Paper
  elevation={2}
  sx={paperSx}
>
<Box sx={headerBoxSx}>
<Typography variant="h6" fontWeight="bold">
  {title}
</Typography>
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
          <TableRow sx={headerRowSx}>
                          <TableCell>Employee</TableCell>
              <TableCell>Check In</TableCell>
              <TableCell>Check Out</TableCell>
              <TableCell>Working Hrs</TableCell>
              <TableCell>Break Time</TableCell>
              <TableCell>Extra Hrs</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((row) => {
              const { bg, color } = statusColor(row.status);
              return (
                <TableRow key={row.name} hover>
                  <TableCell>
                  <Box sx={avatarBoxSx}>
                  <Avatar sx={avatarSx}>
                        {row.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          {row.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {row.role}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>{row.checkIn}</TableCell>
                  <TableCell>{row.checkOut}</TableCell>
                  <TableCell>{row.workingHours}</TableCell>
                  <TableCell>{row.breakTime}</TableCell>
                  <TableCell>{row.extraHours}</TableCell>
                  <TableCell>
                  <Chip
  label={row.status}
  size="small"
  sx={chipSx(bg, color)}
/>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}