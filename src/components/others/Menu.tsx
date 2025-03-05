import { Menu } from "react-admin";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material/";
import { ResourceGroups } from "../../constants";

export const MyMenu = () => (
  <Menu>
    {ResourceGroups.map((group) => (
      <Accordion key={group.label}>
        <AccordionSummary aria-controls="panel1-content" id="panel1-header">
          <Typography component="span">{group.label}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {group.resources.map(({ path, label, icon: Icon }) => {
            return (
              <Menu.Item
                key={path}
                to={"/" + path}
                primaryText={label}
                leftIcon={<Icon />}
              />
            );
          })}
        </AccordionDetails>
      </Accordion>
    ))}
  </Menu>
);
