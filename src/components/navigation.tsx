import React from "react";
import { BottomNavigation, Icon, useNavigate, useLocation } from "zmp-ui";

// Bottom navigation: Vòng quay / Phần thưởng / Cá nhân
const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <BottomNavigation
      fixed
      activeKey={location.pathname}
      onChange={(key) => navigate(key)}
    >
      <BottomNavigation.Item
        key="/"
        label="Vòng quay"
        icon={<Icon icon="zi-star" />}
        activeIcon={<Icon icon="zi-star-solid" />}
      />
      <BottomNavigation.Item
        key="/rewards"
        label="Phần thưởng"
        icon={<Icon icon="zi-list-2" />}
      />
      <BottomNavigation.Item
        key="/profile"
        label="Cá nhân"
        icon={<Icon icon="zi-user" />}
      />
    </BottomNavigation>
  );
};

export default Navigation;
