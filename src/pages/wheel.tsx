import React, { useRef, useState } from "react";
import { Page, Box, Text, Icon, useSnackbar } from "zmp-ui";
import { useRecoilState, useSetRecoilState } from "recoil";
import LuckyWheel from "../components/lucky-wheel";
import { gemsState, spinsState, historyState } from "../state";
import { PRIZES, SEGMENT_ANGLE, pickPrizeIndex, Prize } from "../services/game";
import { formatNumber } from "../utils";

const FULL_SPINS = 6; // số vòng quay trọn trước khi dừng

const WheelPage = () => {
  const [gems, setGems] = useRecoilState(gemsState);
  const [spins, setSpins] = useRecoilState(spinsState);
  const setHistory = useSetRecoilState(historyState);
  const { openSnackbar } = useSnackbar();

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [reward, setReward] = useState<Prize | null>(null);
  const pendingIndex = useRef(-1);

  const spin = () => {
    if (spinning) return;
    if (spins <= 0) {
      openSnackbar({ text: "Hết lượt quay rồi! Nhận thêm lượt nhé 🎯", type: "warning" });
      return;
    }
    setSpins((s) => s - 1);

    const index = pickPrizeIndex();
    pendingIndex.current = index;

    // Đưa tâm lát trúng về vị trí kim (đỉnh): quay tiến nhiều vòng rồi dừng đúng chỗ
    const within = 360 - (index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2);
    setRotation((prev) => prev - (prev % 360) + 360 * FULL_SPINS + within);
    setSpinning(true);
  };

  const handleRest = () => {
    if (!spinning) return;
    setSpinning(false);
    const prize = PRIZES[pendingIndex.current];
    if (prize.gems > 0) setGems((g) => g + prize.gems);
    setHistory((h) => [
      {
        id: `${Date.now()}-${prize.id}`,
        prizeId: prize.id,
        gems: prize.gems,
        label: prize.label,
        emoji: prize.emoji,
        at: Date.now(),
      },
      ...h,
    ]);
    setReward(prize);
  };

  const addSpins = () => {
    setSpins((s) => s + 1);
    openSnackbar({ text: "+1 lượt quay! 🎁", type: "success" });
  };

  return (
    <Page className="page page--game">
      {/* Thanh tài nguyên */}
      <Box className="topbar">
        <div className="chip">
          <Icon icon="zi-more-diamond-solid" />
          <span>{formatNumber(gems)}</span>
        </div>
        <div className="chip">
          <Icon icon="zi-play-solid" />
          <span>{spins} lượt</span>
        </div>
      </Box>

      <Box flex flexDirection="column" alignItems="center" className="hero">
        <Text.Title className="hero__title">🎡 Vòng Quay May Mắn</Text.Title>
        <Text className="hero__sub">Quay là trúng — thử vận may của bạn!</Text>
      </Box>

      <LuckyWheel rotation={rotation} spinning={spinning} onSpin={spin} onRest={handleRest} />

      <Box className="actions">
        <button className="btn-ghost" onClick={addSpins}>
          <Icon icon="zi-play" />
          Nhận thêm lượt
        </button>
        <Text size="xSmall" className="hint">
          💡 Mỗi ngày có lượt quay miễn phí
        </Text>
      </Box>

      {/* Popup trúng thưởng */}
      {reward && (
        <div className="overlay" onClick={() => setReward(null)}>
          <div
            className={`prize-card ${reward.gems === 0 ? "is-miss" : ""} ${reward.jackpot ? "is-jackpot" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="prize-card__emoji">{reward.emoji}</div>
            <Text.Title className="prize-card__title">
              {reward.gems > 0 ? "Chúc mừng!" : "Tiếc quá!"}
            </Text.Title>
            <Text className="prize-card__label">{reward.label}</Text>
            {reward.gems > 0 && (
              <div className="prize-card__gems">
                <Icon icon="zi-more-diamond-solid" /> +{formatNumber(reward.gems)}
              </div>
            )}
            <button className="btn-primary" onClick={() => setReward(null)}>
              {reward.gems > 0 ? "Tuyệt vời!" : "Quay lại"}
            </button>
          </div>
        </div>
      )}
    </Page>
  );
};

export default WheelPage;
