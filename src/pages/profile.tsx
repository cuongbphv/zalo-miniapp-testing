import React, { useState } from "react";
import { Page, Header, Box, Text, Button, Avatar, Icon, useSnackbar } from "zmp-ui";
import { useRecoilValue } from "recoil";
import { getUserInfo } from "zmp-sdk/apis";
import { gemsState, spinsState, totalWonState, spinCountState } from "../state";
import { formatNumber } from "../utils";

interface UserInfo {
  id: string;
  name: string;
  avatar: string;
}

const ProfilePage = () => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const { openSnackbar } = useSnackbar();

  const gems = useRecoilValue(gemsState);
  const spins = useRecoilValue(spinsState);
  const totalWon = useRecoilValue(totalWonState);
  const spinCount = useRecoilValue(spinCountState);

  // === ZMP SDK: lấy thông tin người dùng Zalo ===
  const loadUser = async () => {
    try {
      const { userInfo } = await getUserInfo({ autoRequestPermission: true });
      setUser({ id: userInfo.id, name: userInfo.name, avatar: userInfo.avatar });
    } catch (err) {
      openSnackbar({ text: "Bạn chưa cấp quyền", type: "warning" });
    }
  };

  const stats = [
    { icon: "zi-more-diamond-solid", label: "Kim cương", value: formatNumber(gems) },
    { icon: "zi-play-solid", label: "Lượt còn lại", value: String(spins) },
    { icon: "zi-star-solid", label: "Lần đã quay", value: String(spinCount) },
    { icon: "zi-heart-solid", label: "Tổng đã trúng", value: formatNumber(totalWon) },
  ];

  return (
    <Page className="page">
      <Header title="Cá nhân" showBackIcon={false} />

      <Box flex flexDirection="column" alignItems="center" className="profile-head">
        {user ? (
          <>
            <Avatar size={88} src={user.avatar} />
            <Text.Title className="profile-head__name">{user.name}</Text.Title>
            <Text size="xSmall" className="profile-head__id">Người chơi · ID {user.id}</Text>
          </>
        ) : (
          <>
            <Avatar size={88} />
            <Text className="profile-head__name">Khách</Text>
            <Button size="small" onClick={loadUser} style={{ marginTop: 8 }}>
              Đăng nhập với Zalo
            </Button>
          </>
        )}
      </Box>

      <div className="stat-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-cell">
            <Icon icon={s.icon as any} />
            <span className="stat-cell__value">{s.value}</span>
            <span className="stat-cell__label">{s.label}</span>
          </div>
        ))}
      </div>
    </Page>
  );
};

export default ProfilePage;
