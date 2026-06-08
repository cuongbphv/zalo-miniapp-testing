import React from "react";
import { RecoilRoot } from "recoil";
import {
  App,
  ZMPRouter,
  AnimationRoutes,
  Route,
  SnackbarProvider,
  Box,
} from "zmp-ui";

import WheelPage from "../pages/wheel";
import RewardsPage from "../pages/rewards";
import ProfilePage from "../pages/profile";
import Navigation from "./navigation";

const MyApp = () => {
  return (
    <RecoilRoot>
      <App>
        <SnackbarProvider>
          <ZMPRouter>
            <Box flex flexDirection="column" style={{ height: "100vh" }}>
              <Box flex flexDirection="column" style={{ flex: 1, overflow: "hidden" }}>
                <AnimationRoutes>
                  <Route path="/" element={<WheelPage />} />
                  <Route path="/rewards" element={<RewardsPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                </AnimationRoutes>
              </Box>
              <Navigation />
            </Box>
          </ZMPRouter>
        </SnackbarProvider>
      </App>
    </RecoilRoot>
  );
};

export default MyApp;
