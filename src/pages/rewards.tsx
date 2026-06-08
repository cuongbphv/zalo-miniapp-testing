import React from "react";
import { Page, Header, Box, Text, Icon } from "zmp-ui";
import { useRecoilValue } from "recoil";
import { historyState, totalWonState } from "../state";
import { formatNumber, timeAgo } from "../utils";

const RewardsPage = () => {
  const history = useRecoilValue(historyState);
  const totalWon = useRecoilValue(totalWonState);

  return (
    <Page className="page">
      <Header title="Phần thưởng" showBackIcon={false} />

      <Box className="summary-card">
        <Text size="xSmall" className="summary-card__cap">Tổng kim cương đã trúng</Text>
        <div className="summary-card__value">
          <Icon icon="zi-more-diamond-solid" />
          {formatNumber(totalWon)}
        </div>
      </Box>

      {history.length === 0 ? (
        <Box flex flexDirection="column" alignItems="center" p={8} className="empty">
          <Icon icon="zi-star" size={48} />
          <Text style={{ marginTop: 12 }}>Chưa có phần thưởng nào</Text>
          <Text size="xSmall" className="empty__sub">Quay ngay để nhận thưởng nhé!</Text>
        </Box>
      ) : (
        <Box className="reward-list">
          {history.map((h) => (
            <div key={h.id} className={`reward-row ${h.gems === 0 ? "is-miss" : ""}`}>
              <div className="reward-row__emoji">{h.emoji}</div>
              <Box style={{ flex: 1 }}>
                <Text size="small" className="reward-row__label">{h.label}</Text>
                <Text size="xSmall" className="reward-row__time">{timeAgo(h.at)}</Text>
              </Box>
              {h.gems > 0 ? (
                <span className="reward-row__gain">+{formatNumber(h.gems)} 💎</span>
              ) : (
                <span className="reward-row__miss">—</span>
              )}
            </div>
          ))}
        </Box>
      )}
    </Page>
  );
};

export default RewardsPage;
