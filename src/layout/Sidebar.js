import { useLocation, useNavigate } from "react-router-dom";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";


function Sidebar({
  menuItems,
  drawerSx,
  listItemButtonSx,
  listItemIconSx,
  listItemTextSx,
}) {
  const location = useLocation();
  const navigate = useNavigate();


  return (
    <Drawer
  variant="permanent"
  sx={drawerSx}
>
      <List>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.text}
              selected={isActive}
              onClick={() => navigate(item.path)}
              sx={listItemButtonSx(isActive)}
            >
<ListItemIcon
  sx={listItemIconSx(isActive)}
>                {item.icon}
              </ListItemIcon>

              <ListItemText
  primary={item.text}
  sx={listItemTextSx(isActive)} 
/>
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
}
export default Sidebar;