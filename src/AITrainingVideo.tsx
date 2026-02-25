import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { TransitionWrapper } from "./components/TransitionWrapper";

// Scene components
import { TitleMotionScene } from "./components/scenes/TitleMotionScene";
import { ChapterListScene } from "./components/scenes/ChapterListScene";
import { DefaultScene } from "./components/scenes/DefaultScene";
import { CTAScene } from "./components/scenes/CTAScene";

// ── AI研修動画 シーンデータ（約2分 = 3600フレーム @30fps） ──

const scenes = [
  // 1. タイトル（13秒 = 390フレーム）
  {
    mode: "title-motion" as const,
    text: "これからのビジネスに欠かせないAIの基礎を学びましょう。",
    titleText: "AI基礎研修",
    subtitle: "ビジネスパーソンのためのAI入門ガイド",
    background: "gradient-blue-dark",
    durationInFrames: 390,
  },
  // 2. カリキュラム一覧（17秒 = 510フレーム）
  {
    mode: "chapter-list" as const,
    text: "本研修は4つのチャプターで構成されています。",
    section: "カリキュラム",
    background: "white-clean",
    chapters: [
      { number: 1, title: "AIとは？ ー 基本概念を理解する", icon: "robot", color: "#2563EB" },
      { number: 2, title: "機械学習の基本 ー データから学ぶ仕組み", icon: "chart", color: "#10B981" },
      { number: 3, title: "生成AIの仕組み ー ChatGPTの裏側", icon: "lightbulb", color: "#F59E0B" },
      { number: 4, title: "AI活用事例 ー 業務での実践ポイント", icon: "target", color: "#8B5CF6" },
    ],
    durationInFrames: 510,
  },
  // 3. AIとは？（16秒 = 480フレーム）
  {
    mode: "default" as const,
    text: "AIとは、人間の知的な振る舞いをコンピュータで再現する技術の総称です。",
    section: "Chapter 1",
    background: "white-clean",
    transition: "slideLeft" as const,
    highlight: { text: "AI = 人間の知能を模倣する技術", sound: "" },
    accent: "#2563EB",
    durationInFrames: 480,
  },
  // 4. 機械学習の基本（16秒 = 480フレーム）
  {
    mode: "default" as const,
    text: "機械学習は、大量のデータからパターンを見つけ、予測や分類を行う手法です。",
    section: "Chapter 2",
    background: "light-gray",
    transition: "zoomIn" as const,
    highlight: { text: "データ → 学習 → 予測", sound: "" },
    accent: "#10B981",
    durationInFrames: 480,
  },
  // 5. 生成AIの仕組み（16秒 = 480フレーム）
  {
    mode: "default" as const,
    text: "生成AIは、学習したデータをもとに文章・画像・コードなどを新たに生み出します。",
    section: "Chapter 3",
    background: "white-clean",
    transition: "slideLeft" as const,
    highlight: { text: "大規模言語モデル（LLM）が核心", sound: "" },
    accent: "#F59E0B",
    durationInFrames: 480,
  },
  // 6. AI活用事例（16秒 = 480フレーム）
  {
    mode: "default" as const,
    text: "議事録作成、データ分析、カスタマーサポートなど、業務の効率化に幅広く活用できます。",
    section: "Chapter 4",
    background: "light-gray",
    transition: "zoomIn" as const,
    highlight: { text: "業務効率を最大化", sound: "" },
    accent: "#8B5CF6",
    durationInFrames: 480,
  },
  // 7. AI活用の注意点（14秒 = 420フレーム）
  {
    mode: "default" as const,
    text: "AIの出力は必ず人間が確認し、個人情報や機密情報の取り扱いには十分注意しましょう。",
    section: "注意事項",
    background: "white-clean",
    transition: "slideLeft" as const,
    highlight: { text: "人間の確認 + 情報管理が必須", sound: "" },
    accent: "#EF4444",
    durationInFrames: 420,
  },
  // 8. まとめ・CTA（12秒 = 360フレーム）
  {
    mode: "cta" as const,
    text: "AIを正しく理解し、日々の業務に活かしていきましょう。",
    ctaText: "AI活用をはじめよう",
    ctaUrl: "",
    contactInfo: "社内AI推進チームへお気軽にご相談ください",
    background: "gradient-blue-green",
    durationInFrames: 360,
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SCENE_COMPONENTS: Record<string, React.FC<{ scene: any }>> = {
  "title-motion": TitleMotionScene,
  "chapter-list": ChapterListScene,
  default: DefaultScene,
  cta: CTAScene,
};

export const AITrainingVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const defaultDuration = 30 * fps;

  const sceneTimeline = scenes.map((scene, i) => {
    const duration = scene.durationInFrames ?? defaultDuration;
    const startFrame = scenes
      .slice(0, i)
      .reduce(
        (sum, s) => sum + (s.durationInFrames ?? defaultDuration),
        0,
      );
    return { scene, startFrame, duration };
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        fontFamily:
          "'Noto Sans JP', 'Hiragino Sans', system-ui, sans-serif",
      }}
    >
      {sceneTimeline.map((entry, i) => {
        const mode = entry.scene.mode ?? "default";
        const SceneComponent = SCENE_COMPONENTS[mode] ?? DefaultScene;

        return (
          <Sequence
            key={i}
            from={entry.startFrame}
            durationInFrames={entry.duration}
          >
            <TransitionWrapper transition={entry.scene.transition}>
              <SceneComponent scene={entry.scene} />
            </TransitionWrapper>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
